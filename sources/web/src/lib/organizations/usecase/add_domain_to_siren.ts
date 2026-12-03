import { identite_runtime } from "#src/lib/activities";
import { get_organization_by_id } from "#src/queries/organizations";
import {
  schema,
  type IdentiteProconnectDatabaseCradle,
  type IdentiteProconnectPgDatabase,
} from "@~/identite-proconnect/database";
import {
  EmailDomainPendingVerificationValues,
  EmailDomainVerificationEnum,
} from "@~/identite-proconnect/types";
import {
  and,
  asc,
  count,
  desc,
  eq,
  inArray,
  like,
  notInArray,
  sql,
} from "drizzle-orm";
import { change_email_domain_verification } from "./change_email_domain_verification";

const get_organization_siret = get_organization_by_id({
  columns: { siret: true },
});

export async function add_domain_to_siren(
  { pg, sub }: IdentiteProconnectDatabaseCradle & { sub: string },
  {
    domain,
    organization_id,
    organization_ids,
  }: {
    domain: string;
    organization_id: number;
    organization_ids: ReadonlyArray<number>;
  },
) {
  return pg.transaction(async (tx) => {
    const runtime = identite_runtime(tx).as({ sub, type: "moderator" });
    const verification_type = EmailDomainVerificationEnum.enum.verified;
    const { siret } = await get_organization_siret(tx, organization_id);
    const chosen_ids = new Set(organization_ids);
    chosen_ids.delete(organization_id);

    const siblings =
      chosen_ids.size === 0
        ? []
        : await find_siren_siblings(tx, {
            domain,
            organization_ids: [...chosen_ids],
            siren: siret.substring(0, 9),
          });
    if (siblings.length !== chosen_ids.size) {
      const sibling_ids = new Set(siblings.map(({ id }) => id));
      return {
        kind: "organizations_outside_siren",
        organization_ids: [...chosen_ids].filter((id) => !sibling_ids.has(id)),
      } as const;
    }

    const origin = await verify_origin(
      { runtime, tx },
      { domain, organization_id },
    );
    let promoted_members_count = origin.promoted_members_count;
    const skipped_organization_ids: number[] = [];
    const verified_organization_ids = origin.written ? [organization_id] : [];
    for (const { id, settled_domains } of siblings) {
      if (settled_domains > 0) {
        skipped_organization_ids.push(id);
        continue;
      }
      const { activity_id, promoted_members } =
        await change_email_domain_verification(
          { runtime },
          { domain, organization_id: id, verification_type },
        );
      if (origin.cause_activity_id !== null)
        // shortcut: runtime 0.6.0 changeEmailDomainVerification takes no cause_activity_id; drop once it does
        await tx
          .update(schema.activity_logs)
          .set({ cause_activity_id: origin.cause_activity_id })
          .where(eq(schema.activity_logs.id, activity_id));
      promoted_members_count += promoted_members.length;
      verified_organization_ids.push(id);
    }

    return {
      kind: "siren_domain_verified",
      promoted_members_count,
      skipped_organization_ids,
      verified_organization_ids,
    } as const;
  });
}

async function verify_origin(
  {
    runtime,
    tx,
  }: {
    runtime: Parameters<typeof change_email_domain_verification>[0]["runtime"];
    tx: IdentiteProconnectPgDatabase;
  },
  { domain, organization_id }: { domain: string; organization_id: number },
) {
  const verified_domain = await tx.query.email_domains.findFirst({
    columns: { id: true },
    where: (table, { and, eq }) =>
      and(
        eq(table.organization_id, organization_id),
        eq(table.domain, domain),
        eq(table.verification_type, EmailDomainVerificationEnum.enum.verified),
      ),
  });
  if (verified_domain === undefined) {
    const { activity_id, promoted_members } =
      await change_email_domain_verification(
        { runtime },
        {
          domain,
          organization_id,
          verification_type: EmailDomainVerificationEnum.enum.verified,
        },
      );
    return {
      cause_activity_id: activity_id,
      promoted_members_count: promoted_members.length,
      written: true,
    };
  }

  const [latest] = await tx
    .select({ id: schema.activity_logs.id })
    .from(schema.activity_logs)
    .where(
      and(
        eq(schema.activity_logs.organization_id, organization_id),
        eq(schema.activity_logs.action, "domain.verified"),
        sql`${schema.activity_logs.context}->'outcome'->>'email_domain_id' = ${String(verified_domain.id)}`,
      ),
    )
    .orderBy(desc(schema.activity_logs.id))
    .limit(1);
  return {
    cause_activity_id: latest?.id ?? null,
    promoted_members_count: 0,
    written: false,
  };
}

function find_siren_siblings(
  pg: IdentiteProconnectPgDatabase,
  {
    domain,
    organization_ids,
    siren,
  }: { domain: string; organization_ids: number[]; siren: string },
) {
  return pg
    .select({
      id: schema.organizations.id,
      settled_domains: count(schema.email_domains.id),
    })
    .from(schema.organizations)
    .leftJoin(
      schema.email_domains,
      and(
        eq(schema.email_domains.organization_id, schema.organizations.id),
        eq(schema.email_domains.domain, domain),
        notInArray(schema.email_domains.verification_type, [
          ...EmailDomainPendingVerificationValues,
        ]),
      ),
    )
    .where(
      and(
        like(schema.organizations.siret, `${siren}%`),
        inArray(schema.organizations.id, organization_ids),
      ),
    )
    .groupBy(schema.organizations.id)
    .orderBy(asc(schema.organizations.id));
}
