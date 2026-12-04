import type { EmailDomainVerificationType } from "@~/identite-proconnect/types";
import type { IdentiteProconnectPgDatabase } from "../..";
import { schema } from "../..";

//
export async function insert_interieur(db: IdentiteProconnectPgDatabase) {
  const insert = await db
    .insert(schema.organizations)
    .values({
      cached_activite_principale: "84.11Z",
      cached_adresse: "Hotel de beauvau, place beauvau, 75008 Paris",
      cached_categorie_juridique: "7113",
      cached_code_officiel_geographique: "75108",
      cached_code_postal: "75008",
      cached_enseigne: "",
      cached_est_active: true,
      cached_est_diffusible: true,
      cached_etat_administratif: "A",
      cached_libelle_activite_principale:
        "84.11Z - Administration publique générale",
      cached_libelle_categorie_juridique: "Ministère",
      cached_libelle_tranche_effectif: "500 à 999 salariés, en 2024",
      cached_libelle: "Ministere de l'interieur",
      cached_nom_complet: "Ministere de l'interieur",
      cached_siege_social: true,
      cached_statut_diffusion: "diffusible",
      cached_tranche_effectifs: "41",
      cached_tranche_effectifs_unite_legale: "51",
      created_at: "2022-08-08T17:43:15.501+00:00",
      organization_info_fetched_at: "2022-08-08T17:43:15.501+00:00",
      siret: "11001401600015",
      updated_at: "2022-08-08T17:43:15.501+00:00",
    })
    .returning();

  const organization = insert.at(0)!;
  await db.insert(schema.email_domains).values({
    domain: "interieur.gouv.fr",
    organization_id: organization.id,
    verification_type: "not_verified_yet" satisfies EmailDomainVerificationType,
  });

  return organization;
}
