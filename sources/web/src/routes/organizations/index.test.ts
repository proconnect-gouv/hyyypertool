//

import { authorized, set_userinfo } from "#src/middleware/auth";
import { set_config } from "#src/middleware/config";
import { set_hyyyper_pg } from "#src/middleware/hyyyperbase";
import { set_identite_pg } from "#src/middleware/identite-pg";
import { set_nonce } from "#src/middleware/nonce";
import { parse_html, text_of } from "#src/testing";
import {
  hyyyper_pglite,
  empty_database as hyyyperbase_empty_database,
} from "@~/hyyyperbase/testing";
import { insert_moderateur } from "@~/hyyyperbase/testing/users";
import { schema } from "@~/identite-proconnect/database";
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

test("GET /organizations?q lists a siren's organizations only, and falls back to the text search when no siren matches", async () => {
  const moderator = await insert_moderateur(hyyyper_pglite);
  await pg.insert(schema.organizations).values([
    { cached_libelle: "siege", siret: "13002526500013" },
    { cached_libelle: "annexe", siret: "13002526500021" },
    { cached_libelle: "decalee", siret: "99130025265001" },
  ]);
  const server = new Hono()
    .use(set_config({}))
    .use(set_hyyyper_pg(hyyyper_pglite))
    .use(set_identite_pg(pg))
    .use(set_nonce("nonce"))
    .use(set_userinfo({ email: moderator.email, sub: moderator.sub! }))
    .use(authorized())
    .route("/organizations", app);
  const listed_sirets = async (q: string) =>
    [
      ...parse_html(
        await (await server.request(`/organizations?q=${q}`)).text(),
      ).querySelectorAll("tbody tr td:nth-child(2)"),
    ]
      .map(text_of)
      .sort();

  expect({
    siren: await listed_sirets("130025265"),
    siret_suffix: await listed_sirets("526500013"),
  }).toEqual({
    siren: ["13002526500013", "13002526500021"],
    siret_suffix: ["13002526500013"],
  });
});
