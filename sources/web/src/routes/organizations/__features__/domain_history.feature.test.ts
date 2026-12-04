import { empty_databases, start_app, stop_app } from "#src/testing";
import { hyyyper_pglite } from "@~/hyyyperbase/testing";
import { insert_moderateur } from "@~/hyyyperbase/testing/users";
import { insert_database } from "@~/identite-proconnect/database/seed/insert";
import { pg } from "@~/identite-proconnect/database/testing";
import { afterAll, beforeAll } from "bun:test";
import { Scenario } from "buncept";

//

beforeAll(start_app);
beforeAll(async () => {
  await empty_databases();
  await insert_database(pg);
  await insert_moderateur(hyyyper_pglite);
});
afterAll(stop_app);

//

Scenario(
  "Le modérateur voit qui a autorisé, refusé puis supprimé le domaine anct.gouv.fr",
  ({ I }) => {
    I.amOnPage("/organizations/domains");
    I.click({
      role: "link",
      name: "Domaine non vérifié anct.gouv.fr pour Agence nationale de la cohesion des territoires (ANCT)",
    });
    I.see("« Agence nationale de la cohesion des territoires (ANCT) »");

    I.click("🕓 Historique des domaines");
    I.see("Aucun historique.");

    I.click("Menu");
    I.click("✅ Domaine autorisé");
    I.within("~Activité domain.verified", () => {
      I.see("moderateur@beta.gouv.fr");
      I.see("Domaine anct.gouv.fr vérifié (verified)");
      I.see(
        "jean@anct.gouv.fr : Membre promu (domain_not_verified_yet → domain)",
      );
      I.dontSee("rdubigny@beta.gouv.fr");
    });

    I.click("Menu");
    I.click("🚫 Domaine refusé");
    I.within("~Activité domain.refused", () => {
      I.see("moderateur@beta.gouv.fr");
      I.see("Domaine anct.gouv.fr refusé");
    });
    I.seeElement("~Activité domain.verified");

    I.click("Menu");
    I.click("🗑️ Supprimer");
    I.within({ role: "dialog" }, () => {
      I.see(
        "Êtes-vous sûr de vouloir supprimer le domaine « anct.gouv.fr » de l'organisation « Agence nationale de la cohesion des territoires (ANCT) » ?",
      );
      I.click("Confirmer");
    });
    I.within("~Activité domain.removed", () => {
      I.see("moderateur@beta.gouv.fr");
      I.see("Domaine anct.gouv.fr supprimé (refused)");
    });
    I.seeElement("~Activité domain.refused");
  },
);
