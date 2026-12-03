//

import type { Pagination } from "#src/schema";
import {
  schema,
  type IdentiteProconnectPgDatabase,
} from "@~/identite-proconnect/database";
import { between, desc, count as drizzle_count, ilike, or } from "drizzle-orm";

//

export async function get_organizations_list(
  pg: IdentiteProconnectPgDatabase,
  {
    search,
    pagination = { page: 0, page_size: 10 },
  }: {
    search?: string;
    pagination?: Pagination;
  },
) {
  const { page, page_size: take } = pagination;
  const text_where = search
    ? or(
        ilike(schema.organizations.cached_libelle, `%${search}%`),
        ilike(schema.organizations.siret, `%${search}%`),
      )
    : undefined;
  const siren_where =
    search && /^\d{9}$/.test(search)
      ? between(schema.organizations.siret, `${search}00000`, `${search}99999`)
      : undefined;

  return pg.transaction(async function organization_with_count(tx) {
    const [{ value: siren_count } = { value: 0 }] = siren_where
      ? await tx
          .select({ value: drizzle_count() })
          .from(schema.organizations)
          .where(siren_where)
      : [];
    const where = siren_count > 0 ? siren_where : text_where;
    const organizations = await tx.query.organizations.findMany({
      columns: {
        cached_code_officiel_geographique: true,
        cached_libelle: true,
        created_at: true,
        id: true,
        siret: true,
      },
      limit: take,
      offset: page * take,
      orderBy: desc(schema.organizations.created_at),
      where,
      with: { email_domains: { columns: { domain: true } } },
    });
    const [{ value: count } = { value: NaN }] = await tx
      .select({ value: drizzle_count() })
      .from(schema.organizations)
      .where(where);
    return { organizations, count };
  });
}
