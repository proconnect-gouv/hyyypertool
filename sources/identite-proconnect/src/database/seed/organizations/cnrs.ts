//

import { schema, type IdentiteProconnectPgDatabase } from "../..";

//

export async function insert_cnrs(pg: IdentiteProconnectPgDatabase) {
  const [{ id: organization_id } = { id: NaN }] = await pg
    .insert(schema.organizations)
    .values({
      cached_activite_principale: "72.19Z",
      cached_adresse: "3 rue michel-ange, 75016 Paris",
      cached_categorie_juridique: "7389",
      cached_code_officiel_geographique: "75116",
      cached_code_postal: "75016",
      cached_enseigne: "",
      cached_est_active: true,
      cached_est_diffusible: true,
      cached_etat_administratif: "A",
      cached_libelle_activite_principale:
        "72.19Z - Recherche-développement en autres sciences physiques et naturelles",
      cached_libelle_categorie_juridique:
        "Établissement public national à caractère administratif",
      cached_libelle_tranche_effectif: "1 000 à 1 999 salariés, en 2024",
      cached_libelle: "Centre national de la recherche scientifique (CNRS)",
      cached_nom_complet: "Centre national de la recherche scientifique (CNRS)",
      cached_statut_diffusion: "diffusible",
      cached_tranche_effectifs: "42",
      cached_tranche_effectifs_unite_legale: "53",
      created_at: "2024-01-19T21:27:42.009+00:00",
      organization_info_fetched_at: "2025-02-24T08:34:25.731+00:00",
      siret: "18008901303720",
      updated_at: "2025-02-24T08:34:25.731+00:00",
    })
    .returning({ id: schema.organizations.id });

  return organization_id;
}
