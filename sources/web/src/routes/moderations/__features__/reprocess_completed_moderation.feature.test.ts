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
  "Marie Bon à rejoindre l'Université Paris Cité par erreur",
  ({ I }) => {
    I.amOnPage("/moderations");
    I.see("Liste des moderations");
    I.click("Plus de filtres");
    I.fillField("Filtrer les modérations…", "is:processed date:2011-11-12");
    I.pressKey("Enter");
    I.click("Modération non vérifié de Marie Bon pour 13002573700011");
    I.seeTitleEquals("Modération non vérifié de Marie Bon pour 13002573700011");

    I.see("Cette modération a été marqué comme traité");
    I.see(
      "Marie Bon a rejoint une organisation avec un domain non vérifié « Universite paris cite »",
    );
    I.seeElement("~Membre Marie Bon (marie.bon@u-paris.fr)");

    I.click("Retraiter");
    I.see("✅ Accepter");
    I.dontSee("Cette modération a été marqué comme traité");
    I.see("👥 0 membre connu dans l’organisation");
    I.dontSeeElement("~Membre Marie Bon (marie.bon@u-paris.fr)");
    I.seeElement({
      css: "details[open] [aria-label='Membres de l’organisation']",
    });
    I.dontSee("Recherche des dirigeants...");

    I.click("✅ Accepter");
    I.seeNumberOfVisibleElements("~la modale de validation", 1);

    I.amOnPage("/users");
    I.click({
      role: "link",
      name: "Utilisateur Marie Bon (marie.bon@u-paris.fr)",
    });
    I.click("🕓 3 activités de Marie");
    I.within("~Activité member.removed", () => {
      I.see("Universite paris cite");
      I.see("Membre supprimé");
    });
  },
);
