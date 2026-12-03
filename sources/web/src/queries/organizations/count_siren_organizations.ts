import {
  schema,
  type IdentiteProconnectPgDatabase,
} from "@~/identite-proconnect/database";
import { isSiretValid } from "@proconnect-gouv/proconnect.core/security";
import { between, count as drizzle_count } from "drizzle-orm";

export async function count_siren_organizations(
  pg: IdentiteProconnectPgDatabase,
  siret: string,
) {
  if (!isSiretValid(siret)) return null;
  const siren = siret.substring(0, 9);
  const [{ value: count } = { value: NaN }] = await pg
    .select({ value: drizzle_count() })
    .from(schema.organizations)
    .where(
      between(schema.organizations.siret, `${siren}00000`, `${siren}99999`),
    );

  return count;
}
