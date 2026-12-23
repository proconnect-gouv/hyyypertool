//

import { EmailDomainVerificationEnum } from "#src/types";
import type { IdentiteProconnectPgDatabase } from "../..";
import { schema } from "../..";

//

const justice = {
  cached_activite_principale: "84.23Z",
  cached_libelle_activite_principale: "84.23Z - Justice",
  cached_libelle_categorie_juridique:
    "Autorité administrative ou publique indépendante",
  created_at: "1970-01-01T00:00:00+00:00",
  updated_at: "2026-12-14T00:00:00+01:00",
};

export async function insert_conseil_d_etat(db: IdentiteProconnectPgDatabase) {
  const [siege, cnda_ferme, stationnement, cnda] = await db
    .insert(schema.organizations)
    .values([
      {
        ...justice,
        cached_adresse: "1 place du Palais Royal, 75001 Paris",
        cached_etat_administratif: "A",
        cached_libelle: "Conseil d'Etat",
        cached_nom_complet: "Conseil d'Etat",
        cached_siege_social: true,
        siret: "11000027000014",
      },
      {
        ...justice,
        cached_adresse: "35 rue Cuvier, 93100 Montreuil",
        cached_etat_administratif: "F",
        cached_libelle: "Cour nationale droit asile CNDA",
        cached_nom_complet: "Conseil d'Etat",
        siret: "11000027000022",
      },
      {
        ...justice,
        cached_adresse: "2 rue Edouard Michaud, 87100 Limoges",
        cached_etat_administratif: "A",
        cached_libelle: "Tribunal du stationnement payant",
        cached_nom_complet: "Conseil d'Etat",
        siret: "11000027000030",
      },
      {
        ...justice,
        cached_adresse: "13 place du Général de Gaulle, 93100 Montreuil",
        cached_etat_administratif: "A",
        cached_libelle: "Cour nationale du droit d'asile",
        cached_nom_complet: "Conseil d'Etat",
        siret: "11000027000048",
      },
    ])
    .returning();
  if (!siege || !cnda_ferme || !stationnement || !cnda)
    throw new Error("Conseil d'Etat establishments missing");

  await db.insert(schema.email_domains).values([
    {
      domain: "conseil-etat.fr",
      organization_id: siege.id,
      verification_type: EmailDomainVerificationEnum.enum.verified,
    },
    {
      domain: "juradm.fr",
      organization_id: siege.id,
      verification_type: EmailDomainVerificationEnum.enum.external,
    },
    {
      domain: "conseil-etat.fr",
      organization_id: cnda.id,
      verification_type: EmailDomainVerificationEnum.enum.verified,
    },
  ]);

  const [camille, hugo] = await db
    .insert(schema.users)
    .values([
      {
        created_at: "2024-03-04T10:00:00+01:00",
        email: "camille.lefevre@conseil-etat.fr",
        family_name: "Lefèvre",
        given_name: "Camille",
        job: "Greffière",
        updated_at: "2024-03-04T10:00:00+01:00",
      },
      {
        created_at: "2024-03-04T10:00:00+01:00",
        email: "hugo.martin@conseil-etat.fr",
        family_name: "Martin",
        given_name: "Hugo",
        job: "Rapporteur",
        updated_at: "2024-03-04T10:00:00+01:00",
      },
    ])
    .returning();
  if (!camille || !hugo) throw new Error("Conseil d'Etat members missing");

  await db.insert(schema.users_organizations).values([
    {
      organization_id: stationnement.id,
      user_id: camille.id,
      verification_type: "domain_not_verified_yet",
    },
    {
      organization_id: cnda_ferme.id,
      user_id: hugo.id,
      verification_type: "domain_not_verified_yet",
    },
  ]);

  return siege;
}
