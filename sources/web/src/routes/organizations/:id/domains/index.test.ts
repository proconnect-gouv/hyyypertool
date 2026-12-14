//

import { authorized, set_userinfo } from "#src/middleware/auth";
import { set_config } from "#src/middleware/config";
import { set_hyyyper_pg } from "#src/middleware/hyyyperbase";
import {
  set_identite_pg,
  set_identite_pg_client,
} from "#src/middleware/identite-pg";
import { set_identite_runtime } from "#src/middleware/identite-runtime";
import { set_nonce } from "#src/middleware/nonce";
import { parse_html, text_of } from "#src/testing";
import {
  hyyyper_pglite,
  empty_database as hyyyperbase_empty_database,
} from "@~/hyyyperbase/testing";
import { insert_moderateur } from "@~/hyyyperbase/testing/users";
import { schema } from "@~/identite-proconnect/database";
import {
  create_adora_pony_user,
  create_pink_diamond_user,
  create_red_diamond_user,
  create_unicorn_organization,
} from "@~/identite-proconnect/database/seed/unicorn";
import {
  client,
  empty_database,
  migrate,
  pg,
} from "@~/identite-proconnect/database/testing";
import {
  EmailDomainVerificationEnum,
  LinkEnum,
} from "@~/identite-proconnect/types";
import { beforeAll, beforeEach, expect, setSystemTime, test } from "bun:test";
import { asc } from "drizzle-orm";
import { Hono } from "hono";
import { ok } from "node:assert/strict";
import app from "./index";

//

beforeAll(migrate);
beforeEach(empty_database);
beforeEach(hyyyperbase_empty_database);
setSystemTime(new Date("2222-01-01T00:00:00.000Z"));

//

function cause_server(moderator: { email: string; sub: string | null }) {
  return new Hono()
    .use(set_config({}))
    .use(set_hyyyper_pg(hyyyper_pglite))
    .use(set_identite_pg(pg))
    .use(set_nonce("nonce"))
    .use(set_userinfo({ email: moderator.email, sub: moderator.sub! }))
    .use(set_identite_runtime())
    .use(authorized())
    .route("/:id/domains", app);
}

function put_domain(
  server: ReturnType<typeof cause_server>,
  organization_id: number,
  cause_activity_id?: number,
) {
  return server.request(`/${organization_id}/domains`, {
    body: new URLSearchParams([
      ...(cause_activity_id === undefined
        ? []
        : [["cause_activity_id", `${cause_activity_id}`]]),
      ["domain", "siren.xyz"],
    ]),
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    method: "PUT",
  });
}

async function insert_organizations() {
  const [siege, annexe, ailleurs] = await pg
    .insert(schema.organizations)
    .values([
      { cached_libelle: "siege", siret: "12345678900001" },
      { cached_libelle: "annexe", siret: "12345678900002" },
      { cached_libelle: "ailleurs", siret: "98765432100001" },
    ])
    .returning({ id: schema.organizations.id });
  ok(siege && annexe && ailleurs);
  return { ailleurs_id: ailleurs.id, annexe_id: annexe.id, siege_id: siege.id };
}

async function verify_cause(
  server: ReturnType<typeof cause_server>,
  organization_id: number,
) {
  expect((await put_domain(server, organization_id)).status).toBe(200);
  const cause = await pg.query.activity_logs.findFirst({
    columns: { id: true },
    where: (table, { and, eq }) =>
      and(
        eq(table.organization_id, organization_id),
        eq(table.action, "domain.verified"),
      ),
  });
  ok(cause);
  return cause.id;
}

async function siren_selection_props(
  server: ReturnType<typeof cause_server>,
  organization_id: number,
) {
  const response = await server.request(
    `/${organization_id}/domains/siren?domain=siren.xyz`,
  );
  const island = parse_html(await response.text()).querySelector(
    'x-island[data-export="SirenSelection"]',
  );
  ok(island);
  return JSON.parse(island.getAttribute("data-props") ?? "") as {
    cause_activity_id: number | null;
  };
}

async function history_rows(
  server: ReturnType<typeof cause_server>,
  organization_id: number,
) {
  const response = await server.request(`/${organization_id}/domains/history`);
  return [
    ...parse_html(await response.text()).querySelectorAll(
      'tr[aria-label^="Activité"]',
    ),
  ].map(text_of);
}

test("GET /organizations/:id/domains returns domains for organization", async () => {
  const moderator = await insert_moderateur(hyyyper_pglite);
  const organization_id = await create_unicorn_organization(pg);

  await pg.insert(schema.email_domains).values({
    domain: "rainbow.xyz",
    organization_id,
    verification_type: EmailDomainVerificationEnum.enum.not_verified_yet,
  });

  const response = await new Hono()
    .use(set_config({}))
    .use(set_hyyyper_pg(hyyyper_pglite))
    .use(set_identite_pg(pg))
    .use(set_nonce("nonce"))
    .use(set_userinfo({ email: moderator.email, sub: moderator.sub! }))
    .use(authorized())
    .route("/:id/domains", app)
    .request(`/${organization_id}/domains?describedby=test-id`);

  expect(response.status).toBe(200);

  const html = await response.text();
  expect(html).toContain("unicorn.xyz");
  expect(html).toContain("rainbow.xyz");
});

test("GET /organizations/:id/domains/siren hands the origin's domain verification to the selection as the cause of the siblings' ones", async () => {
  const moderator = await insert_moderateur(hyyyper_pglite);
  const { siege_id } = await insert_organizations();
  const server = cause_server(moderator);

  const { cause_activity_id: before } = await siren_selection_props(
    server,
    siege_id,
  );
  const cause_activity_id = await verify_cause(server, siege_id);
  const { cause_activity_id: after } = await siren_selection_props(
    server,
    siege_id,
  );

  expect({ after, before }).toEqual({ after: cause_activity_id, before: null });
});

test("GET /organizations/:id/domains/siren starts the unchecked organizations unticked", async () => {
  const moderator = await insert_moderateur(hyyyper_pglite);
  const { annexe_id, siege_id } = await insert_organizations();
  const response = await cause_server(moderator).request(
    `/${siege_id}/domains/siren?domain=siren.xyz&unchecked=${annexe_id}`,
  );
  const island = parse_html(await response.text()).querySelector(
    'x-island[data-export="SirenSelection"]',
  );

  expect(
    JSON.parse(island?.getAttribute("data-props") ?? "").unchecked_ids,
  ).toEqual([annexe_id]);
});

test("PUT /organizations/:id/domains trims the new domain", async () => {
  const moderator = await insert_moderateur(hyyyper_pglite);
  const organization_id = await create_unicorn_organization(pg);
  const adora_pony_user_id = await create_adora_pony_user(pg);
  const pink_diamond_user_id = await create_pink_diamond_user(pg);
  const red_diamond_user_id = await create_red_diamond_user(pg);

  await pg.insert(schema.users_organizations).values({
    organization_id: organization_id,
    user_id: adora_pony_user_id,
    verification_type: LinkEnum.enum.domain_not_verified_yet,
  });
  await pg.insert(schema.users_organizations).values({
    organization_id: organization_id,
    user_id: pink_diamond_user_id,
    verification_type: LinkEnum.enum.no_validation_means_available,
  });
  await pg.insert(schema.users_organizations).values({
    organization_id: organization_id,
    user_id: red_diamond_user_id,
    verification_type: LinkEnum.enum.proof_received,
  });

  {
    const result = await pg.query.email_domains.findMany({
      where: (table, { eq }) => eq(table.organization_id, organization_id),
    });
    expect(result).toMatchInlineSnapshot(`
      [
        {
          "can_be_suggested": true,
          "created_at": "2222-01-01 00:00:00+00",
          "domain": "unicorn.xyz",
          "id": 1,
          "organization_id": 1,
          "updated_at": "2222-01-01 00:00:00+00",
          "verification_type": "verified",
          "verified_at": null,
        },
      ]
    `);
  }

  const response = await new Hono()
    .use(set_config({}))
    .use(set_hyyyper_pg(hyyyper_pglite))
    .use(set_identite_pg(pg))
    .use(set_identite_pg_client(client as any))
    .use(set_nonce("nonce"))
    .use(set_userinfo({ email: moderator.email, sub: moderator.sub! }))
    .use(set_identite_runtime())
    .use(authorized())
    .route("/:id/domains", app)
    .request(`/${organization_id}/domains`, {
      method: "PUT",
      body: new URLSearchParams({ domain: "  unicorn.xyz  " }),
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
    });

  expect(response.status).toBe(200);
  expect(response.headers.get("HX-Trigger")).toBe(
    "DOMAIN_UPDATED, MEMBERS_UPDATED",
  );

  {
    const result = await pg.query.email_domains.findMany({
      where: (table, { eq }) => eq(table.organization_id, organization_id),
    });
    expect(result).toMatchInlineSnapshot(`
      [
        {
          "can_be_suggested": true,
          "created_at": "2222-01-01 00:00:00+00",
          "domain": "unicorn.xyz",
          "id": 2,
          "organization_id": 1,
          "updated_at": "2222-01-01 00:00:00+00",
          "verification_type": "verified",
          "verified_at": "2222-01-01 00:00:00+00",
        },
      ]
    `);
  }
  {
    const result = await pg.query.users_organizations.findMany({
      where: (table, { eq }) => eq(table.organization_id, organization_id),
      orderBy: asc(schema.users_organizations.user_id),
    });
    expect(result).toMatchInlineSnapshot(`
      [
        {
          "created_at": "1970-01-01 00:00:00+00",
          "is_external": false,
          "organization_id": 1,
          "updated_at": "2222-01-01 00:00:00+00",
          "user_id": 1,
          "verification_type": "domain",
          "verified_at": null,
        },
        {
          "created_at": "1970-01-01 00:00:00+00",
          "is_external": false,
          "organization_id": 1,
          "updated_at": "2222-01-01 00:00:00+00",
          "user_id": 2,
          "verification_type": "domain",
          "verified_at": null,
        },
        {
          "created_at": "1970-01-01 00:00:00+00",
          "is_external": false,
          "organization_id": 1,
          "updated_at": "1970-01-01 00:00:00+00",
          "user_id": 3,
          "verification_type": "proof_received",
          "verified_at": null,
        },
      ]
    `);
  }
});

test("PUT /organizations/:id/domains with a cause from the same siren verifies the domain and links its activity to the cause", async () => {
  const moderator = await insert_moderateur(hyyyper_pglite);
  const { annexe_id, siege_id } = await insert_organizations();
  const server = cause_server(moderator);
  const cause_activity_id = await verify_cause(server, siege_id);

  const response = await put_domain(server, annexe_id, cause_activity_id);

  expect(response.status).toBe(200);
  expect(response.headers.get("HX-Trigger")).toBe(
    "DOMAIN_UPDATED, MEMBERS_UPDATED",
  );
  expect(
    await pg.query.email_domains.findMany({
      where: (table, { eq }) => eq(table.organization_id, annexe_id),
    }),
  ).toMatchObject([{ domain: "siren.xyz", verification_type: "verified" }]);
  expect(
    await pg.query.activity_logs.findMany({
      columns: { action: true, cause_activity_id: true },
      where: (table, { eq }) => eq(table.organization_id, annexe_id),
    }),
  ).toEqual([{ action: "domain.verified", cause_activity_id }]);
});

test("PUT /organizations/:id/domains refuses a cause from another siren and writes nothing", async () => {
  const moderator = await insert_moderateur(hyyyper_pglite);
  const { ailleurs_id, annexe_id } = await insert_organizations();
  const server = cause_server(moderator);
  const cause_activity_id = await verify_cause(server, ailleurs_id);

  const response = await put_domain(server, annexe_id, cause_activity_id);

  expect(response.status).toBe(400);
  expect(await response.text()).toBe(
    "L'activité d'origine concerne une organisation d'un autre SIREN.",
  );
  expect(
    await pg.query.email_domains.findMany({
      where: (table, { eq }) => eq(table.organization_id, annexe_id),
    }),
  ).toEqual([]);
});

test("PUT /organizations/:id/domains refuses a cause that verified another domain and writes nothing", async () => {
  const moderator = await insert_moderateur(hyyyper_pglite);
  const { annexe_id, siege_id } = await insert_organizations();
  const server = cause_server(moderator);
  const verified = await server.request(`/${siege_id}/domains`, {
    body: new URLSearchParams({ domain: "autre.xyz" }),
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    method: "PUT",
  });
  expect(verified.status).toBe(200);
  const cause = await pg.query.activity_logs.findFirst({
    columns: { id: true },
    where: (table, { and, eq }) =>
      and(
        eq(table.organization_id, siege_id),
        eq(table.action, "domain.verified"),
      ),
  });
  ok(cause);

  const response = await put_domain(server, annexe_id, cause.id);

  expect({
    domains: await pg.query.email_domains.findMany({
      where: (table, { eq }) => eq(table.organization_id, annexe_id),
    }),
    status: response.status,
    text: await response.text(),
  }).toEqual({
    domains: [],
    status: 400,
    text: "L'activité d'origine vérifie un autre domaine.",
  });
});

test("PUT /organizations/:id/domains refuses a cause from the same organization", async () => {
  const moderator = await insert_moderateur(hyyyper_pglite);
  const { siege_id } = await insert_organizations();
  const server = cause_server(moderator);
  const cause_activity_id = await verify_cause(server, siege_id);

  const response = await put_domain(server, siege_id, cause_activity_id);

  expect({ status: response.status, text: await response.text() }).toEqual({
    status: 400,
    text: "L'activité d'origine concerne cette même organisation.",
  });
});

test("PUT /organizations/:id/domains with a cause refuses a closed organization and writes nothing", async () => {
  const moderator = await insert_moderateur(hyyyper_pglite);
  const { siege_id } = await insert_organizations();
  const [fermee] = await pg
    .insert(schema.organizations)
    .values({
      cached_etat_administratif: "F",
      cached_libelle: "fermee",
      siret: "12345678900009",
    })
    .returning({ id: schema.organizations.id });
  ok(fermee);
  const server = cause_server(moderator);
  const cause_activity_id = await verify_cause(server, siege_id);

  const response = await put_domain(server, fermee.id, cause_activity_id);

  expect({
    domains: await pg.query.email_domains.findMany({
      where: (table, { eq }) => eq(table.organization_id, fermee.id),
    }),
    status: response.status,
    text: await response.text(),
  }).toEqual({
    domains: [],
    status: 400,
    text: "L'organisation est fermée.",
  });
});

test("PUT /organizations/:id/domains with a cause answers 404 when the organization is gone", async () => {
  const moderator = await insert_moderateur(hyyyper_pglite);
  const { siege_id } = await insert_organizations();
  const server = cause_server(moderator);
  const cause_activity_id = await verify_cause(server, siege_id);

  const response = await put_domain(server, 999_999, cause_activity_id);

  expect({ status: response.status, text: await response.text() }).toEqual({
    status: 404,
    text: "L'organisation est introuvable.",
  });
});

test("PUT /organizations/:id/domains refuses a cause that is not a domain verification and writes nothing", async () => {
  const moderator = await insert_moderateur(hyyyper_pglite);
  const { annexe_id, siege_id } = await insert_organizations();
  const [cause] = await pg
    .insert(schema.activity_logs)
    .values({
      action: "domain.refused",
      actor_ref: moderator.sub!,
      actor_type: "moderator",
      app: "hyyypertool",
      context: {
        inputs: { domain: "siren.xyz", verification_type: "refused" },
        outcome: { email_domain_id: 1, replaced_verification_types: [] },
      },
      organization_id: siege_id,
    })
    .returning({ id: schema.activity_logs.id });
  ok(cause);

  const response = await put_domain(
    cause_server(moderator),
    annexe_id,
    cause.id,
  );

  expect(response.status).toBe(400);
  expect(await response.text()).toBe(
    "L'activité d'origine n'est pas une vérification de domaine.",
  );
  expect(
    await pg.query.email_domains.findMany({
      where: (table, { eq }) => eq(table.organization_id, annexe_id),
    }),
  ).toEqual([]);
});

test("GET /organizations/:id/domains/history tells where a sibling's verification came from and lists it on the origin", async () => {
  const moderator = await insert_moderateur(hyyyper_pglite);
  const { annexe_id, siege_id } = await insert_organizations();
  const server = cause_server(moderator);
  const cause_activity_id = await verify_cause(server, siege_id);
  await put_domain(server, annexe_id, cause_activity_id);

  expect(await history_rows(server, annexe_id)).toEqual([
    `01/01/2222 01:00:00 ${moderator.email} Domaine siren.xyz vérifié (verified) ↳ Suite à : Domaine siren.xyz vérifié (verified) sur siege (12345678900001) par ${moderator.email}`,
  ]);
  expect(await history_rows(server, siege_id)).toEqual([
    `01/01/2222 01:00:00 ${moderator.email} Domaine siren.xyz vérifié (verified) annexe (12345678900002) : Domaine siren.xyz vérifié (verified)`,
  ]);
});

test("DELETE /organizations/:id/domains/:domain_id removes domain", async () => {
  const moderator = await insert_moderateur(hyyyper_pglite);
  const organization_id = await create_unicorn_organization(pg);

  const [{ id: domain_id } = { id: NaN }] = await pg
    .insert(schema.email_domains)
    .values({
      domain: "tobedeleted.xyz",
      organization_id,
      verification_type: EmailDomainVerificationEnum.enum.not_verified_yet,
    })
    .returning({ id: schema.email_domains.id });

  const response = await new Hono()
    .use(set_config({}))
    .use(set_hyyyper_pg(hyyyper_pglite))
    .use(set_identite_pg(pg))
    .use(set_nonce("nonce"))
    .use(set_userinfo({ email: moderator.email, sub: moderator.sub! }))
    .use(set_identite_runtime())
    .use(authorized())
    .route("/:id/domains", app)
    .request(`/${organization_id}/domains/${domain_id}`, {
      method: "DELETE",
    });

  expect(response.status).toBe(200);
  expect(response.headers.get("HX-Trigger")).toBe("DOMAIN_UPDATED");

  {
    const result = await pg.query.email_domains.findMany({
      where: (table, { eq }) => eq(table.organization_id, organization_id),
    });
    expect(result).toMatchInlineSnapshot(`
      [
        {
          "can_be_suggested": true,
          "created_at": "2222-01-01 00:00:00+00",
          "domain": "unicorn.xyz",
          "id": 1,
          "organization_id": 1,
          "updated_at": "2222-01-01 00:00:00+00",
          "verification_type": "verified",
          "verified_at": null,
        },
      ]
    `);
  }
});

test("PATCH /organizations/:id/domains/:domain_id updates verification type to verified", async () => {
  const moderator = await insert_moderateur(hyyyper_pglite);
  const organization_id = await create_unicorn_organization(pg);
  const adora_pony_user_id = await create_adora_pony_user(pg);
  const pink_diamond_user_id = await create_pink_diamond_user(pg);
  const red_diamond_user_id = await create_red_diamond_user(pg);

  await pg.insert(schema.users_organizations).values({
    organization_id,
    user_id: adora_pony_user_id,
    verification_type: LinkEnum.enum.domain_not_verified_yet,
  });
  await pg.insert(schema.users_organizations).values({
    organization_id,
    user_id: pink_diamond_user_id,
    verification_type: LinkEnum.enum.no_validation_means_available,
  });
  await pg.insert(schema.users_organizations).values({
    organization_id,
    user_id: red_diamond_user_id,
    verification_type: LinkEnum.enum.proof_received,
  });

  // Insert an unverified domain matching the seed users' email domain
  const [{ id: domain_id } = { id: NaN }] = await pg
    .insert(schema.email_domains)
    .values({
      domain: "unicorn.xyz",
      organization_id,
      verification_type: EmailDomainVerificationEnum.enum.not_verified_yet,
    })
    .returning({ id: schema.email_domains.id });

  const response = await new Hono()
    .use(set_config({}))
    .use(set_hyyyper_pg(hyyyper_pglite))
    .use(set_identite_pg(pg))
    .use(set_identite_pg_client(client as any))
    .use(set_nonce("nonce"))
    .use(set_userinfo({ email: moderator.email, sub: moderator.sub! }))
    .use(set_identite_runtime())
    .use(authorized())
    .route("/:id/domains", app)
    .request(`/${organization_id}/domains/${domain_id}?type=verified`, {
      method: "PATCH",
    });

  expect(response.status).toBe(200);
  expect(response.headers.get("HX-Trigger")).toBe(
    "DOMAIN_UPDATED, MEMBERS_UPDATED",
  );

  {
    const result = await pg.query.email_domains.findMany({
      where: (table, { eq }) => eq(table.organization_id, organization_id),
    });
    expect(result).toMatchInlineSnapshot(`
      [
        {
          "can_be_suggested": true,
          "created_at": "2222-01-01 00:00:00+00",
          "domain": "unicorn.xyz",
          "id": 3,
          "organization_id": 1,
          "updated_at": "2222-01-01 00:00:00+00",
          "verification_type": "verified",
          "verified_at": "2222-01-01 00:00:00+00",
        },
      ]
    `);
  }
  {
    const result = await pg.query.users_organizations.findMany({
      where: (table, { eq }) => eq(table.organization_id, organization_id),
      orderBy: asc(schema.users_organizations.user_id),
    });
    expect(result).toMatchInlineSnapshot(`
      [
        {
          "created_at": "1970-01-01 00:00:00+00",
          "is_external": false,
          "organization_id": 1,
          "updated_at": "2222-01-01 00:00:00+00",
          "user_id": 1,
          "verification_type": "domain",
          "verified_at": null,
        },
        {
          "created_at": "1970-01-01 00:00:00+00",
          "is_external": false,
          "organization_id": 1,
          "updated_at": "2222-01-01 00:00:00+00",
          "user_id": 2,
          "verification_type": "domain",
          "verified_at": null,
        },
        {
          "created_at": "1970-01-01 00:00:00+00",
          "is_external": false,
          "organization_id": 1,
          "updated_at": "1970-01-01 00:00:00+00",
          "user_id": 3,
          "verification_type": "proof_received",
          "verified_at": null,
        },
      ]
    `);
  }
});

test("PATCH /organizations/:id/domains/:domain_id refuses a domain and removes its members", async () => {
  const moderator = await insert_moderateur(hyyyper_pglite);
  const organization_id = await create_unicorn_organization(pg);
  const adora_pony_user_id = await create_adora_pony_user(pg);

  await pg.insert(schema.users_organizations).values({
    organization_id,
    user_id: adora_pony_user_id,
    verification_type: LinkEnum.enum.domain_not_verified_yet,
  });
  const domain = await pg.query.email_domains.findFirst({
    where: (table, { eq }) => eq(table.organization_id, organization_id),
  });
  ok(domain);

  const response = await new Hono()
    .use(set_config({}))
    .use(set_hyyyper_pg(hyyyper_pglite))
    .use(set_identite_pg(pg))
    .use(set_nonce("nonce"))
    .use(set_userinfo({ email: moderator.email, sub: moderator.sub! }))
    .use(set_identite_runtime())
    .use(authorized())
    .route("/:id/domains", app)
    .request(`/${organization_id}/domains/${domain.id}?type=refused`, {
      method: "PATCH",
    });

  expect(response.status).toBe(200);
  expect(response.headers.get("HX-Trigger")).toBe(
    "DOMAIN_UPDATED, MEMBERS_UPDATED",
  );

  expect(
    await pg.query.email_domains.findMany({
      where: (table, { eq }) => eq(table.organization_id, organization_id),
    }),
  ).toMatchObject([
    {
      domain: "unicorn.xyz",
      organization_id,
      verification_type: "refused",
      verified_at: null,
    },
  ]);
  expect(
    await pg.query.users_organizations.findFirst({
      where: (table, { eq }) => eq(table.user_id, adora_pony_user_id),
    }),
  ).toBeUndefined();
});
