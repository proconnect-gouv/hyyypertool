import { EmailDomainVerificationEnum } from "#src/types";
import type { IdentiteProconnectPgDatabase } from "../..";
import { schema } from "../..";

export async function insert_meae(db: IdentiteProconnectPgDatabase) {
  const insert = await db
    .insert(schema.organizations)
    .values({
      cached_activite_principale: "84.11Z",
      cached_adresse: "37 quai d'orsay, 75007 Paris",
      cached_categorie_juridique: "7113",
      cached_code_officiel_geographique: "75107",
      cached_code_postal: "75007",
      cached_enseigne: "",
      cached_est_active: true,
      cached_est_diffusible: true,
      cached_etat_administratif: "A",
      cached_libelle_activite_principale:
        "84.11Z - Administration publique générale",
      cached_libelle_categorie_juridique: "Ministère",
      cached_libelle_tranche_effectif: "50 à 99 salariés, en 2024",
      cached_libelle: "Ministere de l'europe et des affaires etrangeres",
      cached_nom_complet: "Ministere de l'europe et des affaires etrangeres",
      cached_statut_diffusion: "diffusible",
      cached_tranche_effectifs: "21",
      cached_tranche_effectifs_unite_legale: "31",
      created_at: "2024-01-19T21:07:26.917+00:00",
      organization_info_fetched_at: "2025-02-27T07:52:35.288+00:00",
      siret: "11000601200014",
      updated_at: "2025-02-27T07:52:35.288+00:00",
    })
    .returning();

  const organization = insert.at(0)!;
  await db.insert(schema.email_domains).values({
    domain: "diplomatie.gouv.fr",
    organization_id: organization.id,
    verification_type: EmailDomainVerificationEnum.enum.verified,
  });
  return organization;
}
