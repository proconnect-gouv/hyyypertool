//

import {
  ADMINISTRATION_BLACKLIST,
  ADMINISTRATION_WHITELIST,
  ADMINISTRATIONS,
} from "@proconnect-gouv/proconnect.annuaire_entreprises";
import { mostUsedFreeEmailDomains as most_used_free_email_domains } from "@proconnect-gouv/proconnect.core/data";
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
import {
  is_sort,
  KEYS,
  text_of,
  values_of,
  type Key,
  type Sort,
  type Term,
  type Values,
} from "./parse_q";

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

const is_free_email = sql`lower(split_part(${schema.users.email}, '@', 2)) = any(${sql.param(most_used_free_email_domains)}::text[])`;

const filters = {
  by: (values) =>
    filter_by(values, (value) =>
      ilike(schema.moderations.moderated_by, `%${value}%`),
    ),
  date: (values) =>
    filter_by(
      values,
      (value) =>
        sql`(${schema.moderations.created_at} AT TIME ZONE 'Europe/Paris')::date = ${value}`,
    ),
  domain: (values) => filter_by(values, () => is_free_email),
  email: (values) =>
    filter_by(values, (value) => ilike(schema.users.email, `%${value}%`)),
  is: (values) =>
    filter_by(values, (value) =>
      value === "pending"
        ? isNull(schema.moderations.moderated_at)
        : value === "processed"
          ? isNotNull(schema.moderations.moderated_at)
          : eq(schema.moderations.status, value),
    ),
  org: (values) => filter_by(values, () => is_service_public),
  service: ({ exclude, include }) => [
    or(
      ...include.map((value) =>
        value
          ? eq(schema.moderations.sp_name, value)
          : isNull(schema.moderations.sp_name),
      ),
    ),
    ...exclude.map((value) =>
      value
        ? sql`${schema.moderations.sp_name} IS DISTINCT FROM ${value}`
        : isNotNull(schema.moderations.sp_name),
    ),
  ],
  siret: (values) =>
    filter_by(values, (value) =>
      ilike(schema.organizations.siret, `%${value}%`),
    ),
  sort: () => [],
  type: (values) =>
    filter_by(values, (value) => eq(schema.moderations.type, value)),
} satisfies Record<Key, (values: Values) => (SQL | undefined)[]>;

function filter_by(
  { exclude, include }: Values,
  to_sql: (value: string) => SQL | undefined,
) {
  return [
    or(...include.map(to_sql)),
    ...exclude.map((value) => {
      const condition = to_sql(value);
      return condition && not(condition);
    }),
  ];
}

function text_filter(text: string) {
  if (!text) return undefined;
  return or(
    ilike(schema.users.email, `%${text}%`),
    ilike(schema.organizations.siret, `%${text}%`),
    ilike(schema.users.family_name, `%${text}%`),
    ilike(schema.users.given_name, `%${text}%`),
  );
}

const order_map = {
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
} satisfies Record<Sort, SQL>;

export async function get_moderations_list(
  pg: IdentiteProconnectPgDatabase,
  {
    pagination,
    search,
  }: {
    pagination?: Pagination;
    search: Term[];
  },
) {
  const { page, page_size: take } = pagination ?? { page: 0, page_size: 10 };

  const where = and(
    ...KEYS.flatMap((key) => filters[key](values_of(search, key))),
    text_filter(text_of(search)),
  );
  const sort = values_of(search, "sort").include.findLast(is_sort);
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
        sort ? order_map[sort] : asc(schema.moderations.created_at),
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
