//

import { get_organization_by_id } from "#src/queries/organizations";
import {
  schema,
  type IdentiteProconnectPgDatabase,
} from "@~/identite-proconnect/database";
import {
  EmailDomainPendingVerificationEnum,
  EmailDomainVerificationEnum,
} from "@~/identite-proconnect/types";
import { getMembershipChangesByDomainVerification } from "@proconnect-gouv/proconnect.identite/services/organization";
import { and, eq, inArray, like } from "drizzle-orm";
import { match } from "ts-pattern";

//

const get_organization_siret = get_organization_by_id({
  columns: { siret: true },
});

export async function get_siren_siblings(
  pg: IdentiteProconnectPgDatabase,
  { domain, organization_id }: { domain: string; organization_id: number },
) {
  const { siret } = await get_organization_siret(pg, organization_id);
  const siren = siret.substring(0, 9);
  const organizations = await pg.query.organizations.findMany({
    columns: {
      cached_etat_administratif: true,
      cached_libelle: true,
      id: true,
      siret: true,
    },
    orderBy: (table, { asc }) => asc(table.siret),
    where: (table, { between }) =>
      between(table.siret, `${siren}00000`, `${siren}99999`),
    with: {
      email_domains: {
        columns: { verification_type: true },
        where: (table, { eq }) => eq(table.domain, domain),
      },
    },
  });
  const members = await pg
    .select({
      email: schema.users.email,
      organization_id: schema.users_organizations.organization_id,
      verification_type: schema.users_organizations.verification_type,
    })
    .from(schema.users_organizations)
    .innerJoin(
      schema.users,
      eq(schema.users.id, schema.users_organizations.user_id),
    )
    .where(
      and(
        inArray(
          schema.users_organizations.organization_id,
          organizations.map(({ id }) => id),
        ),
        like(schema.users.email, `%@${domain.replace(/[\\%_]/g, "\\$&")}`),
      ),
    );

  return {
    organizations: organizations.map(({ email_domains, ...organization }) => {
      const verification_type = email_domains[0]?.verification_type ?? null;
      const is_settled =
        verification_type !== null &&
        !EmailDomainPendingVerificationEnum.safeParse(verification_type)
          .success;
      const changes = getMembershipChangesByDomainVerification({
        domain,
        members: members.filter(
          ({ organization_id }) => organization_id === organization.id,
        ),
        verification_type: EmailDomainVerificationEnum.enum.verified,
      });
      return {
        ...organization,
        is_origin: organization.id === organization_id,
        is_settled,
        promoted_members_count: is_settled
          ? 0
          : match(changes)
              .with(
                { kind: "domain_approved" },
                ({ promoted_members }) => promoted_members.length,
              )
              .with({ kind: "domain_refused" }, () => 0)
              .exhaustive(),
        verification_type,
      };
    }),
    siren,
  };
}
