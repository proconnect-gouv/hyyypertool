import {
  schema,
  type IdentiteProconnectPgDatabase,
} from "@~/identite-proconnect/database";
import { asc, like } from "drizzle-orm";

export async function get_siren_organization_ids(
  pg: IdentiteProconnectPgDatabase,
  siren: string,
) {
  const organizations = await pg
    .select({ id: schema.organizations.id })
    .from(schema.organizations)
    .where(like(schema.organizations.siret, `${siren}%`))
    .orderBy(asc(schema.organizations.id));

  return organizations.map(({ id }) => id);
}
