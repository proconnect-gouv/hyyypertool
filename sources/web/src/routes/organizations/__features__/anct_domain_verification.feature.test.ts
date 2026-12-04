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
  "Autoriser le domaine anct.gouv.fr depuis la liste des domaines à vérifier",
  ({ I }) => {
    I.amOnPage("/moderations");
    I.click("Domaines à vérifier");
    I.seeInCurrentUrl("/organizations/domains");
    I.seeTitleEquals("Liste des domaines à vérifier");
    I.see("Liste des domaines à vérifier");

    I.within(
      "~Domaine non vérifié pompierre.fr pour Commune de pompierre - Mairie",
      () => {
        I.see("pompierre.fr");
        I.see("21880352600019");
      },
    );
    I.within(
      "~Domaine non vérifié anct.gouv.fr pour Agence nationale de la cohesion des territoires (ANCT)",
      () => {
        I.see("anct.gouv.fr");
        I.see("13002603200016");
      },
    );

    I.seeElement(
      "~Domaine non vérifié anct.gouv.fr pour Agence nationale de la cohesion des territoires (ANCT)",
    );
    I.click({
      role: "link",
      name: "Domaine non vérifié anct.gouv.fr pour Agence nationale de la cohesion des territoires (ANCT)",
    });
    I.see("🏛 A propos de l'organisation");
    I.see("« Agence nationale de la cohesion des territoires (ANCT) »");
    I.see(
      "DÉNOMINATION Agence nationale de la cohesion des territoires (ANCT)",
    );

    I.within("~Domaine anct.gouv.fr (not_verified_yet)", () => {
      I.see("anct.gouv.fr");
      I.see("❓");
    });

    I.click("👥 2 membres enregistrés");
    I.within("~Membre Jean Dupont (jean@anct.gouv.fr)", () => {
      I.see("Jean");
      I.see("Dupont");
      I.see("domain_not_verified_yet");
    });
    I.within("~Membre Raphael Dubigny (rdubigny@beta.gouv.fr)", () => {
      I.see("Raphael");
      I.see("Dubigny");
      I.see("domain_not_verified_yet");
    });

    I.click("Menu");
    I.click("✅ Domaine autorisé");
    I.within("~Domaine anct.gouv.fr (verified)", () => {
      I.see("anct.gouv.fr");
      I.see("✅");
    });

    I.within("~Membre Jean Dupont (jean@anct.gouv.fr)", () => {
      I.see("Jean");
      I.see("Dupont");
      I.see("domain");
      I.dontSee("domain_not_verified_yet");
    });
    I.within("~Membre Raphael Dubigny (rdubigny@beta.gouv.fr)", () => {
      I.see("Raphael");
      I.see("Dubigny");
      I.see("domain_not_verified_yet");
    });

    I.click("Domaines à vérifier");
    I.click("Rafraichir");
    I.within(
      "~Domaine non vérifié pompierre.fr pour Commune de pompierre - Mairie",
      () => {
        I.see("pompierre.fr");
        I.see("21880352600019");
      },
    );
    I.dontSeeElement(
      "~Domaine non vérifié anct.gouv.fr pour Agence nationale de la cohesion des territoires (ANCT)",
    );
    I.dontSee("anct.gouv.fr");
  },
);
