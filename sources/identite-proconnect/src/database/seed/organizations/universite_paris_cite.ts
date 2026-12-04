//

import type { EmailDomainVerificationType } from "#src/types";
import { schema, type IdentiteProconnectPgDatabase } from "../..";

export async function insert_universite_paris_cite(
  pg: IdentiteProconnectPgDatabase,
) {
  const [{ id: organization_id } = { id: NaN }] = await pg
    .insert(schema.organizations)
    .values({
      cached_activite_principale: "85.42Z",
      cached_adresse: "85 boulevard saint-germain, 75006 Paris",
      cached_categorie_juridique: "7383",
      cached_code_officiel_geographique: "75106",
      cached_code_postal: "75006",
      cached_enseigne: "",
      cached_est_active: true,
      cached_est_diffusible: true,
      cached_etat_administratif: "A",
      cached_libelle_activite_principale: "85.42Z - Enseignement supérieur",
      cached_libelle_categorie_juridique:
        "Établissement public national à caractère scientifique culturel et professionnel",
      cached_libelle_tranche_effectif: "5 000 à 9 999 salariés, en 2024",
      cached_libelle: "Universite paris cite",
      cached_nom_complet: "Universite paris cite",
      cached_statut_diffusion: "diffusible",
      cached_tranche_effectifs: "52",
      cached_tranche_effectifs_unite_legale: "52",
      created_at: "2024-01-19T21:28:55.159+00:00",
      organization_info_fetched_at: "2024-02-14T17:02:14.26+00:00",
      siret: "13002573700011",
      updated_at: "2024-02-14T17:02:14.26+00:00",
    })
    .returning({ id: schema.organizations.id });

  await pg.insert(schema.email_domains).values({
    domain: "u-paris.fr",
    organization_id,
    verification_type: "verified" satisfies EmailDomainVerificationType,
    can_be_suggested: true,
    verified_at: "2022-05-11T17:31:44.199+02:00",
    created_at: "2022-04-11T17:31:44.199+02:00",
    updated_at: "2022-04-11T17:31:44.199+02:00",
  });

  return organization_id;
}
