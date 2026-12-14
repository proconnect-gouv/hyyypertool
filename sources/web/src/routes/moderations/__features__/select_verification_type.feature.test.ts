import { empty_databases, start_app, stop_app } from "#src/testing";
import { hyyyper_pglite } from "@~/hyyyperbase/testing";
import { insert_moderateur } from "@~/hyyyperbase/testing/users";
import { insert_database } from "@~/identite-proconnect/database/seed/insert";
import { pg } from "@~/identite-proconnect/database/testing";
import { afterAll, beforeAll } from "bun:test";
import { Scenario } from "buncept";

//

beforeAll(start_app);
afterAll(stop_app);

//

for (const { type_verification, verification_enum } of [
  {
    type_verification: "Aucun",
    verification_enum: "no_validation_means_available",
  },
  {
    type_verification: "Mail officiel",
    verification_enum: "official_contact_email",
  },
  {
    type_verification: "Liste des dirigeants RNA",
    verification_enum: "in_liste_dirigeants_rna",
  },
  {
    type_verification: "Liste des dirigeants RNE",
    verification_enum: "in_liste_dirigeants_rne",
  },
  {
    type_verification: "Justificatif transmis",
    verification_enum: "proof_received",
  },
  {
    type_verification: "Domaine d'ordre professionnel",
    verification_enum: "ordre_professionnel_domain",
  },
]) {
  Scenario(
    `Sélectionner différents types de vérification : ${type_verification}`,
    ({ I }) => {
      beforeAll(async () => {
        await empty_databases();
        await insert_database(pg);
        await insert_moderateur(hyyyper_pglite);
      });

      I.amOnPage("/moderations");
      I.seeTitleEquals("Liste des moderations");
      I.see("Liste des moderations");
      I.click("Modération a traiter de Jean Bon pour 11001401600015");
      I.seeTitleEquals("Modération a traiter de Jean Bon pour 11001401600015");
      I.click("✅ Accepter");

      I.see(
        "A propos de jeanbon@interieur.gouv.fr pour l'organisation Ministere de l'interieur, je valide :",
      );
      I.within("la modale de validation", () => {
        I.click(type_verification);
        I.click("Terminer");
      });
      I.click("Annuler");
      I.see("Cette modération a été marqué comme traitée le");
      I.see("Validé par moderateur@beta.gouv.fr");
      I.click("Moderations");
      I.seeTitleEquals("Liste des moderations");
      I.see("Liste des moderations");
      I.click("Plus de filtres");
      I.fillField("Filtrer les modérations…", "is:processed");
      I.pressKey("Enter");
      I.click("Modération a traiter de Jean Bon pour 11001401600015");
      I.see("👥 1 membre connu dans l’organisation");
      I.within({ row: "Jean" }, () => {
        I.see("Bon");
        I.see(verification_enum);
      });
    },
  );
}
