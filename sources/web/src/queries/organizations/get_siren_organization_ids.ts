import {
  schema,
  type IdentiteProconnectPgDatabase,
} from "@~/identite-proconnect/database";
import { asc, between } from "drizzle-orm";

export async function get_siren_organization_ids(
  pg: IdentiteProconnectPgDatabase,
  siren: string,
) {
  const organizations = await pg
    .select({ id: schema.organizations.id })
    .from(schema.organizations)
    .where(
      between(schema.organizations.siret, `${siren}00000`, `${siren}99999`),
    )
    .orderBy(asc(schema.organizations.id));

  return organizations.map(({ id }) => id);
}
