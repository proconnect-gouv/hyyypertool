//

import { authorized, set_userinfo } from "#src/middleware/auth";
import { set_config } from "#src/middleware/config";
import { set_hyyyper_pg } from "#src/middleware/hyyyperbase";
import { set_identite_pg } from "#src/middleware/identite-pg";
import { set_nonce } from "#src/middleware/nonce";
import {
  hyyyper_pglite,
  empty_database as hyyyperbase_empty_database,
} from "@~/hyyyperbase/testing";
import { insert_moderateur } from "@~/hyyyperbase/testing/users";
import { schema } from "@~/identite-proconnect/database";
import { create_unicorn_organization } from "@~/identite-proconnect/database/seed/unicorn";
import {
  empty_database as identite_empty_database,
  migrate,
  pg,
} from "@~/identite-proconnect/database/testing";
import { beforeAll, beforeEach, expect, test } from "bun:test";
import { Hono } from "hono";
import app from "./index";

//

beforeAll(migrate);
beforeEach(identite_empty_database);
beforeEach(hyyyperbase_empty_database);

//

test("GET /organizations/:id returns organization details", async () => {
  const moderator = await insert_moderateur(hyyyper_pglite);
  const organization_id = await create_unicorn_organization(pg);

  const response = await new Hono()
    .use(
      set_config({
        HTTP_CLIENT_TIMEOUT: 5000,
      }),
    )
    .use(set_hyyyper_pg(hyyyper_pglite))
    .use(set_identite_pg(pg))
    .use(set_nonce("nonce"))
    .use(set_userinfo({ email: moderator.email, sub: moderator.sub! }))
    .use(authorized())
    .route("/:id", app)
    .request(`/${organization_id}`);

  expect(response.status).toBe(200);

  const html = await response.text();

  // Check for organization title section (apostrophe is HTML-encoded)
  expect(html).toContain("🏛 A propos de l&#39;organisation");

  // Verify organization data is displayed
  expect(html).toContain("🦄 libelle"); // cached_libelle from unicorn seed
  expect(html).toContain("🦄 siret"); // siret from unicorn seed

  // Check for domains section
  expect(html).toContain("🌐");
  expect(html).toContain("domaine");

  // Check for members section
  expect(html).toContain("👥");
  expect(html).toContain("membre");
});

test("GET /organizations/:id shows the siren and links the organizations sharing it", async () => {
  const moderator = await insert_moderateur(hyyyper_pglite);
  const [{ id: organization_id } = { id: NaN }] = await pg
    .insert(schema.organizations)
    .values([
      {
        cached_est_active: true,
        cached_libelle: "dinum",
        siret: "13002526500013",
      },
      { cached_libelle: "dinum annexe", siret: "13002526500021" },
      { cached_libelle: "voisin", siret: "13002526600011" },
    ])
    .returning({ id: schema.organizations.id });

  const html = await (
    await new Hono()
      .use(set_config({ HTTP_CLIENT_TIMEOUT: 5000 }))
      .use(set_hyyyper_pg(hyyyper_pglite))
      .use(set_identite_pg(pg))
      .use(set_nonce("nonce"))
      .use(set_userinfo({ email: moderator.email, sub: moderator.sub! }))
      .use(authorized())
      .route("/:id", app)
      .request(`/${organization_id}`)
  ).text();

  expect(html).toContain("SIREN 130 025 265");
  expect(html).toContain("En activité");
  expect(html).toMatch(
    /└ <a class="underline" href="\/organizations\?q=130025265">2 établissements connus<\/a>/,
  );
});
