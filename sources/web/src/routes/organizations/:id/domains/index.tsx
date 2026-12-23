//

import { BadRequestError, NotFoundError } from "#src/errors";
import { hyper_ref } from "#src/html";
import type { HtmxHeader } from "#src/htmx";
import { ORGANISATION_EVENTS } from "#src/lib/organizations";
import {
  add_domain_to_siren,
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
import { formattedPlural } from "#src/ui/plurial";
import { zValidator } from "@hono/zod-validator";
import { roles } from "@~/hyyyperbase";
import { EmailDomainVerificationEnum } from "@~/identite-proconnect/types";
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
      const siblings_count =
        (await get_siren_organization_ids(identite_pg, siren)).length - 1;
      const $siren_panel = hyper_ref("siren_panel");

      return render(
        <>
          <Table
            domains={domains}
            describedby={describedby}
            is_editor={is_editor}
            siblings_count={siblings_count}
            siren_panel={$siren_panel}
          />
          <div id={$siren_panel}></div>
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
      const {
        domain,
        "organization_ids[]": organization_ids,
        scope,
      } = req.valid("form");

      if (domain.includes("@"))
        throw new BadRequestError(
          "Domain should not contain the '@' character",
        );

      if (scope === "siren") {
        const outcome = await add_domain_to_siren(
          { pg: identite_pg, sub: userinfo.sub },
          { domain, organization_id, organization_ids },
        );
        return match(outcome)
          .with(
            { kind: "organizations_outside_siren" },
            ({ organization_ids }) =>
              text(
                `Organisations hors du SIREN : ${organization_ids.join(", ")}`,
                400,
              ),
          )
          .with(
            { kind: "siren_domain_verified" },
            ({
              promoted_members_count: promoted,
              skipped_organization_ids,
              verified_organization_ids,
            }) => {
              const verified = verified_organization_ids.length;
              const skipped = skipped_organization_ids.length;
              return text("OK", 200, {
                "HX-Trigger": JSON.stringify({
                  [ORGANISATION_EVENTS.enum.DOMAIN_UPDATED]: {},
                  [ORGANISATION_EVENTS.enum.MEMBERS_UPDATED]: {},
                  notify: {
                    message: [
                      `${verified} ${formattedPlural(verified, { one: "organisation mise à jour", other: "organisations mises à jour" })}`,
                      `${promoted} ${formattedPlural(promoted, { one: "membre promu", other: "membres promus" })}`,
                      ...(skipped === 0
                        ? []
                        : [
                            `${skipped} ${formattedPlural(skipped, { one: "ignorée", other: "ignorées" })} (domaine déjà qualifié)`,
                          ]),
                    ].join(", "),
                    title: `Domaine ${domain} ajouté au SIREN`,
                    variant: "success",
                  },
                }),
              } as HtmxHeader);
            },
          )
          .exhaustive();
      }

      await change_email_domain_verification(
        { runtime: identite_runtime },
        {
          domain,
          organization_id,
          verification_type: EmailDomainVerificationEnum.enum.verified,
        },
      );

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
  )
  .route("/siren", domain_siren_router);
