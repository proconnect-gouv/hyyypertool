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

test("GET /organizations/:id reopens the siren panel kept in its URL", async () => {
  const moderator = await insert_moderateur(hyyyper_pglite);
  const organization_id = await create_unicorn_organization(pg);
  const server = new Hono()
    .use(set_config({ HTTP_CLIENT_TIMEOUT: 5000 }))
    .use(set_hyyyper_pg(hyyyper_pglite))
    .use(set_identite_pg(pg))
    .use(set_nonce("nonce"))
    .use(set_userinfo({ email: moderator.email, sub: moderator.sub! }))
    .use(authorized())
    .route("/:id", app);
  const panel = async (path: string) => {
    const div = parse_html(
      await (await server.request(path)).text(),
    ).querySelector("#siren_panel");
    return {
      hx_get: div?.getAttribute("hx-get"),
      hx_trigger: div?.getAttribute("hx-trigger"),
    };
  };

  expect(
    await panel(`/${organization_id}?siren_domain=x&siren_unchecked=3`),
  ).toEqual({
    hx_get: `/organizations/${organization_id}/domains/siren?domain=x&unchecked=3`,
    hx_trigger: "load",
  });
  expect(await panel(`/${organization_id}?siren_domain=x`)).toEqual({
    hx_get: `/organizations/${organization_id}/domains/siren?domain=x`,
    hx_trigger: "load",
  });
  expect(await panel(`/${organization_id}`)).toEqual({
    hx_get: null,
    hx_trigger: null,
  });
});

test("GET /organizations/:id shows the siren and links the other organizations sharing it", async () => {
  const moderator = await insert_moderateur(hyyyper_pglite);
  const [
    { id: dinum_id } = { id: NaN },
    { id: annexe_id } = { id: NaN },
    { id: voisin_id } = { id: NaN },
  ] = await pg
    .insert(schema.organizations)
    .values([
      {
        cached_categorie_juridique: "7120",
        cached_est_active: true,
        cached_libelle: "dinum",
        cached_siege_social: true,
        siret: "13002526500013",
      },
      {
        cached_categorie_juridique: "7120",
        cached_est_active: true,
        cached_libelle: "dinum annexe",
        cached_siege_social: false,
        siret: "13002526500021",
      },
      { cached_libelle: "voisin", siret: "13002526600011" },
    ])
    .returning({ id: schema.organizations.id });
  const server = new Hono()
    .use(set_config({ HTTP_CLIENT_TIMEOUT: 5000 }))
    .use(set_hyyyper_pg(hyyyper_pglite))
    .use(set_identite_pg(pg))
    .use(set_nonce("nonce"))
    .use(set_userinfo({ email: moderator.email, sub: moderator.sub! }))
    .use(authorized())
    .route("/:id", app);
  const [{ id: unicorn_id } = { id: NaN }] = await pg
    .insert(schema.organizations)
    .values({
      cached_est_active: false,
      cached_libelle: "siret invalide",
      cached_siege_social: false,
      siret: "🦄 siret",
    })
    .returning({ id: schema.organizations.id });
  const pages = {
    annexe: await (await server.request(`/${annexe_id}`)).text(),
    dinum: await (await server.request(`/${dinum_id}`)).text(),
    unicorn: await (await server.request(`/${unicorn_id}`)).text(),
    voisin: await (await server.request(`/${voisin_id}`)).text(),
  };

  const identity = (html: string) => {
    const line = parse_html(html).querySelector("h1 + div");
    const siblings = line?.querySelector("p + p");
    return {
      badges: [...(line?.querySelectorAll("span") ?? [])].map(text_of),
      siblings: text_of(siblings),
      siblings_href: siblings?.querySelector("a")?.getAttribute("href"),
      siren: text_of(line?.querySelector("a")),
    };
  };

  expect(identity(pages.dinum)).toEqual({
    badges: ["🏛 Administration", "Siège social", "En activité"],
    siblings: "└ 1 autre établissement dans ProConnect",
    siblings_href: "/organizations?q=130025265",
    siren: "SIREN 130 025 265",
  });
  expect(identity(pages.annexe)).toEqual({
    badges: ["🏛 Administration", "Secondaire", "En activité"],
    siblings: "└ 1 autre établissement dans ProConnect",
    siblings_href: "/organizations?q=130025265",
    siren: "SIREN 130 025 265",
  });
  expect(identity(pages.voisin)).toEqual({
    badges: ["Secondaire", "Fermé"],
    siblings: "└ aucun autre établissement dans ProConnect",
    siblings_href: undefined,
    siren: "SIREN 130 025 266",
  });
  expect(identity(pages.unicorn)).toEqual({
    badges: ["Secondaire", "Fermé"],
    siblings: undefined,
    siblings_href: undefined,
    siren: undefined,
  });
});
