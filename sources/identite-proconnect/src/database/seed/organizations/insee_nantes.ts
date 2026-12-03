import type { IdentiteProconnectPgDatabase } from "../..";
import { schema } from "../..";

export async function insert_insee_nantes(db: IdentiteProconnectPgDatabase) {
  const insert = await db
    .insert(schema.organizations)
    .values({
      cached_activite_principale: "84.11Z",
      cached_adresse: "105 rue des francais libres, 44200 Nantes",
      cached_categorie_juridique: "7120",
      cached_code_officiel_geographique: "44109",
      cached_code_postal: "44200",
      cached_enseigne: "DIR REG PAYS DE LA LOIRE SIEGE DE NANTES",
      cached_est_active: true,
      cached_est_diffusible: true,
      cached_etat_administratif: "A",
      cached_libelle_activite_principale:
        "84.11Z - Administration publique générale",
      cached_libelle_categorie_juridique: "Service central d'un ministère",
      cached_libelle_tranche_effectif: "250 à 499 salariés, en 2024",
      cached_libelle:
        "Institut national de la statistique et des etudes economiques (INSEE) - Dir reg pays de la loire siege de nantes",
      cached_nom_complet:
        "Institut national de la statistique et des etudes economiques (INSEE)",
      cached_siege_social: false,
      cached_statut_diffusion: "diffusible",
      cached_tranche_effectifs: "32",
      cached_tranche_effectifs_unite_legale: "52",
      created_at: "1970-01-01T00:00:00+00:00",
      siret: "12002701600357",
      updated_at: "2026-12-03T00:00:00+01:00",
    })
    .returning();

  return insert.at(0)!;
}
