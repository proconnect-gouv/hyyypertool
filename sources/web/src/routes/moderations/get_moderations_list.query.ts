//

import {
  ADMINISTRATION_BLACKLIST,
  ADMINISTRATION_WHITELIST,
  ADMINISTRATIONS,
} from "@proconnect-gouv/proconnect.annuaire_entreprises";
import type { Pagination } from "#src/schema";
import {
  schema,
  type IdentiteProconnectPgDatabase,
} from "@~/identite-proconnect/database";
import {
  and,
  asc,
  desc,
  count as drizzle_count,
  eq,
  ilike,
  inArray,
  isNotNull,
  isNull,
  ne,
  not,
  notInArray,
  or,
  sql,
  type SQL,
} from "drizzle-orm";
import type { Search } from "./context";

//

const siren = sql<string>`left(coalesce(${schema.organizations.siret}, ''), 9)`;

const is_service_public = and(
  isNotNull(schema.organizations.cached_categorie_juridique),
  ne(schema.organizations.cached_categorie_juridique, ""),
  notInArray(siren, ADMINISTRATION_BLACKLIST),
  or(
    isNull(schema.organizations.cached_etat_administratif),
    ne(schema.organizations.cached_etat_administratif, "C"),
  ),
  or(
    inArray(
      siren,
      ADMINISTRATION_WHITELIST.map(({ siren }) => siren),
    ),
    inArray(
      schema.organizations.cached_categorie_juridique,
      ADMINISTRATIONS.map(({ codeJuridique }) => String(codeJuridique)),
    ),
  ),
);

const qualifier_filters: Record<
  string,
  (search: Partial<Search>) => (SQL | undefined)[]
> = {
  email: (s) => [
    ilike(schema.users.email, `%${s.search_email ?? ""}%`),
    s.exclude_email
      ? not(ilike(schema.users.email, `%${s.exclude_email}%`))
      : undefined,
  ],
  siret: (s) => [
    ilike(schema.organizations.siret, `%${s.search_siret ?? ""}%`),
    s.exclude_siret
      ? not(ilike(schema.organizations.siret, `%${s.exclude_siret}%`))
      : undefined,
  ],
  by: (s) => [
    s.search_moderated_by
      ? ilike(schema.moderations.moderated_by, `%${s.search_moderated_by}%`)
      : undefined,
    s.exclude_moderated_by
      ? not(
          ilike(schema.moderations.moderated_by, `%${s.exclude_moderated_by}%`),
        )
      : undefined,
  ],
  type: (s) => [
    s.search_type ? eq(schema.moderations.type, s.search_type) : undefined,
    ...(s.exclude_types ?? []).map((t) => not(eq(schema.moderations.type, t))),
  ],
  service: (s) => [
    s.sp_names?.length
      ? or(
          s.sp_names.includes("")
            ? isNull(schema.moderations.sp_name)
            : undefined,
          s.sp_names.filter(Boolean).length
            ? inArray(schema.moderations.sp_name, s.sp_names.filter(Boolean))
            : undefined,
        )
      : undefined,
    s.exclude_sp_names?.length
      ? and(
          s.exclude_sp_names.includes("")
            ? isNotNull(schema.moderations.sp_name)
            : undefined,
          s.exclude_sp_names.filter(Boolean).length
            ? or(
                isNull(schema.moderations.sp_name),
                not(
                  inArray(
                    schema.moderations.sp_name,
                    s.exclude_sp_names.filter(Boolean),
                  ),
                ),
              )
            : undefined,
        )
      : undefined,
  ],
  is: (s) => [
    s.processed_requests === true
      ? isNotNull(schema.moderations.moderated_at)
      : s.processed_requests === false
        ? isNull(schema.moderations.moderated_at)
        : undefined,
    s.search_status
      ? eq(schema.moderations.status, s.search_status)
      : undefined,
  ],
  date: (s) => [
    s.day
      ? sql`(${schema.moderations.created_at} AT TIME ZONE 'Europe/Paris')::date = ${s.day}`
      : undefined,
    s.exclude_day
      ? not(
          sql`(${schema.moderations.created_at} AT TIME ZONE 'Europe/Paris')::date = ${s.exclude_day}`,
        )
      : undefined,
  ],
  text: (s) => [
    s.search_text
      ? or(
          ilike(schema.users.email, `%${s.search_text}%`),
          ilike(schema.organizations.siret, `%${s.search_text}%`),
          ilike(schema.users.family_name, `%${s.search_text}%`),
          ilike(schema.users.given_name, `%${s.search_text}%`),
        )
      : undefined,
  ],
  org: (s) => [s.public_organizations ? is_service_public : undefined],
};

const order_map: Record<string, SQL> = {
  "created-asc": asc(schema.moderations.created_at),
  "created-desc": desc(schema.moderations.created_at),
  "updated-asc": sql`${schema.moderations.moderated_at} ASC NULLS LAST`,
  "updated-desc": sql`${schema.moderations.moderated_at} DESC NULLS LAST`,
  "organization-asc": asc(schema.organizations.siret),
  "organization-desc": desc(schema.organizations.siret),
  "email-asc": asc(schema.users.email),
  "email-desc": desc(schema.users.email),
  "family-name-asc": sql`${schema.users.family_name} ASC NULLS LAST`,
  "family-name-desc": sql`${schema.users.family_name} DESC NULLS LAST`,
  "given-name-asc": sql`${schema.users.given_name} ASC NULLS LAST`,
  "given-name-desc": sql`${schema.users.given_name} DESC NULLS LAST`,
  "service-asc": sql`${schema.moderations.sp_name} ASC NULLS LAST`,
  "service-desc": sql`${schema.moderations.sp_name} DESC NULLS LAST`,
  "status-asc": asc(schema.moderations.status),
  "status-desc": desc(schema.moderations.status),
  "id-asc": asc(schema.moderations.id),
  "id-desc": desc(schema.moderations.id),
};

export async function get_moderations_list(
  pg: IdentiteProconnectPgDatabase,
  {
    pagination,
    search,
  }: {
    pagination?: Pagination;
    search: Partial<Search>;
  },
) {
  const { page, page_size: take } = pagination ?? { page: 0, page_size: 10 };

  const where = and(
    ...Object.values(qualifier_filters).flatMap((fn) => fn(search)),
  );
  return pg.transaction(async function moderation_count(tx) {
    const moderations = await tx
      .select({
        created_at: schema.moderations.created_at,
        id: schema.moderations.id,
        moderated_at: schema.moderations.moderated_at,
        organization: { siret: schema.organizations.siret },
        sp_name: schema.moderations.sp_name,
        status: schema.moderations.status,
        type: schema.moderations.type,
        user: {
          email: schema.users.email,
          family_name: schema.users.family_name,
          given_name: schema.users.given_name,
        },
      })
      .from(schema.moderations)
      .innerJoin(schema.users, eq(schema.moderations.user_id, schema.users.id))
      .innerJoin(
        schema.organizations,
        eq(schema.moderations.organization_id, schema.organizations.id),
      )
      .where(where)
      .orderBy(
        order_map[search.search_sort ?? ""] ??
          asc(schema.moderations.created_at),
        asc(schema.moderations.id),
      )
      .limit(take)
      .offset(page * take);
    const [{ value: count } = { value: NaN }] = await tx
      .select({ value: drizzle_count() })
      .from(schema.moderations)
      .innerJoin(schema.users, eq(schema.moderations.user_id, schema.users.id))
      .innerJoin(
        schema.organizations,
        eq(schema.moderations.organization_id, schema.organizations.id),
      )
      .where(where);
    return { moderations, count };
  });
}
