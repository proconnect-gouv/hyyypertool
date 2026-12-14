//

import { BadRequestError, NotFoundError } from "#src/errors";
import type { HtmxHeader } from "#src/htmx";
import { identite_runtime } from "#src/lib/activities";
import { ORGANISATION_EVENTS } from "#src/lib/organizations";
import {
  change_email_domain_verification,
  remove_domain_email_by_id,
} from "#src/lib/organizations/usecase";
import { editor_guard } from "#src/middleware/auth";
import type { AppContext } from "#src/middleware/context";
import {
  get_organization_by_id,
  get_siren_organization_ids,
} from "#src/queries/organizations";
import { DescribedBySchema, EntitySchema, IdSchema } from "#src/schema";
import { zValidator } from "@hono/zod-validator";
import { roles } from "@~/hyyyperbase";
import {
  schema,
  type IdentiteProconnectPgDatabase,
} from "@~/identite-proconnect/database";
import { EmailDomainVerificationEnum } from "@~/identite-proconnect/types";
import { eq, sql } from "drizzle-orm";
import { Hono } from "hono";
import { jsxRenderer } from "hono/jsx-renderer";
import { match } from "ts-pattern";
import { z } from "zod";
import { add_params, patch_query } from "./context";
import { get_organization_domains } from "./get_organization_domains.query";
import domain_history_router from "./history";
import domain_siren_router from "./siren";
import { AddDomain, Table } from "./Table";

//

const DomainParams_Schema = z.object({ domain_id: IdSchema });
const get_organization_siret = get_organization_by_id({
  columns: { siret: true },
});

//

export default new Hono<AppContext>()
  .get(
    "/",
    jsxRenderer(),
    zValidator("param", EntitySchema),
    zValidator("query", DescribedBySchema),
    async function GET({ render, req, var: { identite_pg, hyyyper_user } }) {
      const { id: organization_id } = req.valid("param");
      const { describedby } = req.valid("query");

      const is_editor = hyyyper_user.role !== roles.enum.visitor;
      const domains = await get_organization_domains(
        { pg: identite_pg },
        { organization_id },
      );
      const { siret } = await get_organization_siret(
        identite_pg,
        organization_id,
      );
      const siren = siret.substring(0, 9);
      const siblings_count = (
        await get_siren_organization_ids(identite_pg, siren)
      ).filter((id) => id !== organization_id).length;

      return render(
        <>
          <Table
            domains={domains}
            describedby={describedby}
            is_editor={is_editor}
            siblings_count={siblings_count}
          />
          <AddDomain organization_id={organization_id} is_editor={is_editor} />
        </>,
      );
    },
  )
  .route("/history", domain_history_router)
  .use(editor_guard())
  .put(
    "/",
    zValidator("param", EntitySchema),
    zValidator("form", add_params),
    async function PUT({
      text,
      req,
      var: { identite_pg, identite_runtime, userinfo },
    }) {
      const { id: organization_id } = req.valid("param");
      const { cause_activity_id, domain } = req.valid("form");

      if (domain.includes("@"))
        throw new BadRequestError(
          "Domain should not contain the '@' character",
        );

      if (cause_activity_id === undefined)
        await change_email_domain_verification(
          { runtime: identite_runtime },
          {
            domain,
            organization_id,
            verification_type: EmailDomainVerificationEnum.enum.verified,
          },
        );
      else {
        const outcome = await verify_domain_from_cause(
          { pg: identite_pg, sub: userinfo.sub },
          { cause_activity_id, domain, organization_id },
        );
        const refusal = match(outcome)
          .with({ kind: "cause_not_domain_verified" }, () => ({
            message:
              "L'activité d'origine n'est pas une vérification de domaine.",
            status: 400 as const,
          }))
          .with({ kind: "cause_on_same_organization" }, () => ({
            message: "L'activité d'origine concerne cette même organisation.",
            status: 400 as const,
          }))
          .with({ kind: "cause_other_domain" }, () => ({
            message: "L'activité d'origine vérifie un autre domaine.",
            status: 400 as const,
          }))
          .with({ kind: "cause_not_found" }, () => ({
            message: "L'activité d'origine est introuvable.",
            status: 400 as const,
          }))
          .with({ kind: "cause_outside_siren" }, () => ({
            message:
              "L'activité d'origine concerne une organisation d'un autre SIREN.",
            status: 400 as const,
          }))
          .with({ kind: "domain_verified" }, () => null)
          .with({ kind: "organization_closed" }, () => ({
            message: "L'organisation est fermée.",
            status: 400 as const,
          }))
          .with({ kind: "organization_not_found" }, () => ({
            message: "L'organisation est introuvable.",
            status: 404 as const,
          }))
          .exhaustive();
        if (refusal !== null) return text(refusal.message, refusal.status);
      }

      return text("OK", 200, {
        "HX-Trigger": [
          ORGANISATION_EVENTS.enum.DOMAIN_UPDATED,
          ORGANISATION_EVENTS.enum.MEMBERS_UPDATED,
        ].join(", "),
      } as HtmxHeader);
    },
  )
  .delete(
    "/:domain_id",
    zValidator("param", EntitySchema.merge(DomainParams_Schema)),
    async function DELETE({
      text,
      req,
      var: { identite_pg, identite_runtime },
    }) {
      const { domain_id } = req.valid("param");

      const outcome = await remove_domain_email_by_id(
        { pg: identite_pg, runtime: identite_runtime },
        domain_id,
      );
      if (outcome.kind === "domain_not_found")
        throw new NotFoundError("Domain not found");

      return text("OK", 200, {
        "HX-Trigger": ORGANISATION_EVENTS.enum.DOMAIN_UPDATED,
      } as HtmxHeader);
    },
  )
  .route("/siren", domain_siren_router)
  .patch(
    "/:domain_id",
    zValidator("param", EntitySchema.merge(DomainParams_Schema)),
    zValidator("query", patch_query),
    async function PATCH({
      text,
      req,
      var: { identite_pg, identite_runtime },
    }) {
      const { domain_id } = req.valid("param");
      const { type: verification_type } = req.valid("query");

      const email_domain = await identite_pg.query.email_domains.findFirst({
        columns: { domain: true, organization_id: true },
        where: (table, { eq }) => eq(table.id, domain_id),
      });
      if (!email_domain) throw new NotFoundError("Domain not found");
      const { domain, organization_id } = email_domain;

      await change_email_domain_verification(
        { runtime: identite_runtime },
        {
          domain,
          organization_id,
          verification_type,
        },
      );

      return text("OK", 200, {
        "HX-Trigger": [
          ORGANISATION_EVENTS.enum.DOMAIN_UPDATED,
          ORGANISATION_EVENTS.enum.MEMBERS_UPDATED,
        ].join(", "),
      } as HtmxHeader);
    },
  );

//

function verify_domain_from_cause(
  { pg, sub }: { pg: IdentiteProconnectPgDatabase; sub: string },
  {
    cause_activity_id,
    domain,
    organization_id,
  }: { cause_activity_id: number; domain: string; organization_id: number },
) {
  return pg.transaction(async (tx) => {
    const cause = await check_cause(tx, {
      cause_activity_id,
      domain,
      organization_id,
    });
    if (cause.kind !== "cause_ok") return cause;

    const { activity_id } = await change_email_domain_verification(
      { runtime: identite_runtime(tx).as({ sub, type: "moderator" }) },
      {
        domain,
        organization_id,
        verification_type: EmailDomainVerificationEnum.enum.verified,
      },
    );
    // shortcut: runtime 0.6.0 changeEmailDomainVerification takes no cause_activity_id; drop once it does
    await tx
      .update(schema.activity_logs)
      .set({ cause_activity_id })
      .where(eq(schema.activity_logs.id, activity_id));
    return { kind: "domain_verified" } as const;
  });
}

async function check_cause(
  pg: IdentiteProconnectPgDatabase,
  {
    cause_activity_id,
    domain,
    organization_id,
  }: { cause_activity_id: number; domain: string; organization_id: number },
) {
  const [cause] = await pg
    .select({
      action: schema.activity_logs.action,
      domain: sql<
        string | null
      >`${schema.activity_logs.context}->'inputs'->>'domain'`,
      organization_id: schema.activity_logs.organization_id,
      siret: schema.organizations.siret,
    })
    .from(schema.activity_logs)
    .leftJoin(
      schema.organizations,
      eq(schema.organizations.id, schema.activity_logs.organization_id),
    )
    .where(eq(schema.activity_logs.id, cause_activity_id));
  if (cause === undefined) return { kind: "cause_not_found" } as const;
  if (cause.action !== "domain.verified")
    return { kind: "cause_not_domain_verified" } as const;
  if (cause.domain !== domain) return { kind: "cause_other_domain" } as const;
  if (cause.organization_id === organization_id)
    return { kind: "cause_on_same_organization" } as const;

  const target = await pg.query.organizations.findFirst({
    columns: { cached_etat_administratif: true, siret: true },
    where: (table, { eq }) => eq(table.id, organization_id),
  });
  if (target === undefined) return { kind: "organization_not_found" } as const;
  if (target.cached_etat_administratif === "F")
    return { kind: "organization_closed" } as const;
  if (
    cause.siret === null ||
    cause.siret.substring(0, 9) !== target.siret.substring(0, 9)
  )
    return { kind: "cause_outside_siren" } as const;
  return { kind: "cause_ok" } as const;
}
