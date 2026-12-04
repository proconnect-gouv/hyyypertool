//

import type { EmailDomainVerificationType } from "#src/types";
import { schema, type IdentiteProconnectPgDatabase } from "../..";

export async function insert_anct(pg: IdentiteProconnectPgDatabase) {
  const [{ id: organization_id } = { id: NaN }] = await pg
    .insert(schema.organizations)
    .values({
      cached_activite_principale: "84.12Z",
      cached_adresse: "20 avenue de segur, 75007 Paris",
      cached_categorie_juridique: "7389",
      cached_code_officiel_geographique: "75107",
      cached_code_postal: "75007",
      cached_enseigne: "",
      cached_est_active: true,
      cached_est_diffusible: true,
      cached_etat_administratif: "A",
      cached_libelle_activite_principale:
        "84.12Z - Administration publique (tutelle) de la santé, de la formation, de la culture et des services sociaux, autre que sécurité sociale",
      cached_libelle_categorie_juridique:
        "Établissement public national à caractère administratif",
      cached_libelle_tranche_effectif: "250 à 499 salariés, en 2024",
      cached_libelle: "Agence nationale de la cohesion des territoires (ANCT)",
      cached_nom_complet:
        "Agence nationale de la cohesion des territoires (ANCT)",
      cached_siege_social: true,
      cached_statut_diffusion: "diffusible",
      cached_tranche_effectifs_unite_legale: "32",
      cached_tranche_effectifs: "32",
      created_at: "2023-12-19T10:02:33.274+00:00",
      organization_info_fetched_at: "2026-05-27T19:26:33.483+00:00",
      siret: "13002603200016",
      updated_at: "2026-05-27T19:26:33.483+00:00",
    })
    .returning({ id: schema.organizations.id });

  await pg.insert(schema.email_domains).values({
    organization_id,
    domain: "anct.gouv.fr",
    verification_type: "not_verified_yet" satisfies EmailDomainVerificationType,
    can_be_suggested: true,
    verified_at: "2024-03-26T05:37:24.197+02:00",
    created_at: "2023-12-19T10:02:33.274+02:00",
    updated_at: "2024-03-26T05:37:24.197+02:00",
  });

  return organization_id;
}
