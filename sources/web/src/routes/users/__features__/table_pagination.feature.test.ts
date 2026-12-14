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

Scenario("Navigation avant et arrière dans la liste", ({ I }) => {
  I.amOnPage("/users?page_size=1&page=9");
  I.click("Suivant");
  I.see("marie.bon@u-paris.fr");
  I.seeInCurrentUrl("page=10");
  I.click("Précédent");
  I.dontSee("marie.bon@u-paris.fr");
  I.seeInCurrentUrl("page=9");
});
