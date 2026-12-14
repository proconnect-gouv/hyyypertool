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
  "Le modérateur voit les établissements du Conseil d'Etat et les membres que conseil-etat.fr y promouvrait",
  ({ I }) => {
    I.amOnPage("/organizations");
    I.click({
      css: `a[aria-label="Organisation Conseil d'Etat (11000027000014)"]`,
    });

    I.within("~Domaine conseil-etat.fr (verified)", () => {
      I.click("Menu");
      I.click("🏢 Étendre au SIREN (3 autres)…");
    });

    I.see("Organisations du SIREN 110000270 : conseil-etat.fr");
    I.within("~Conseil d'Etat (11000027000014)", () => {
      I.see("(cette organisation)");
      I.see("déjà vérifié");
      I.seeElement("~0 membre promu");
    });
    I.within("~Tribunal du stationnement payant (11000027000030)", () => {
      I.see("active");
      I.see("absent");
      I.seeElement("~1 membre promu");
    });
    I.within("~Cour nationale droit asile CNDA (11000027000022)", () => {
      I.see("fermée");
      I.seeElement("~0 membre promu");
      I.seeElement({ css: "input[type=checkbox]:disabled" });
    });
    I.within("~Cour nationale du droit d'asile (11000027000048)", () => {
      I.see("déjà vérifié");
      I.seeElement("~0 membre promu");
    });
    I.dontSee("Direction interministerielle du numerique");

    I.within("~Domaine juradm.fr (external)", () => {
      I.click("Menu");
      I.dontSee("Étendre au SIREN");
    });
  },
);
