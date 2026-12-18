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

test("GET /organizations/:id/domains offers to extend a verified domain to the other organizations of the siren", async () => {
  const moderator = await insert_moderateur(hyyyper_pglite);
  const [{ id: organization_id } = { id: NaN }] = await pg
    .insert(schema.organizations)
    .values([
      { cached_libelle: "first", siret: "12345678900001" },
      { cached_libelle: "second", siret: "12345678900002" },
    ])
    .returning({ id: schema.organizations.id });
  await pg.insert(schema.email_domains).values([
    {
      domain: "verified.xyz",
      organization_id,
      verification_type: EmailDomainVerificationEnum.enum.verified,
    },
    {
      domain: "external.xyz",
      organization_id,
      verification_type: EmailDomainVerificationEnum.enum.external,
    },
  ]);

  const response = await new Hono()
    .use(set_config({}))
    .use(set_hyyyper_pg(hyyyper_pglite))
    .use(set_identite_pg(pg))
    .use(set_nonce("nonce"))
    .use(set_userinfo({ email: moderator.email, sub: moderator.sub! }))
    .use(authorized())
    .route("/:id/domains", app)
    .request(`/${organization_id}/domains?describedby=test-id`);

  const html = await response.text();
  expect([...html.matchAll(/Étendre au SIREN \(1 autre\)…/g)].length).toBe(1);
  expect(html).toContain("/domains/siren?domain=verified.xyz");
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

function siren_server(moderator: { email: string; sub: string | null }) {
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

function put_siren_domain(
  server: ReturnType<typeof siren_server>,
  organization_id: number,
  organization_ids: ReadonlyArray<number>,
) {
  return server.request(`/${organization_id}/domains`, {
    body: new URLSearchParams([
      ["domain", "siren.xyz"],
      ["scope", "siren"],
      ...organization_ids.map((id) => ["organization_ids[]", `${id}`]),
    ]),
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    method: "PUT",
  });
}

async function history_rows(
  server: ReturnType<typeof siren_server>,
  organization_id: number,
) {
  const html = await (
    await server.request(`/${organization_id}/domains/history`)
  ).text();
  return [...html.matchAll(/<tr aria-label="Activité[^"]*">.*?<\/tr>/gs)].map(
    ([row]) =>
      row
        .replace(/<[^>]+>/g, " ")
        .replace(/\s+/g, " ")
        .trim(),
  );
}

test("GET /organizations/:id/domains/siren lists the siren's organizations with the domain status and the members it would promote", async () => {
  const moderator = await insert_moderateur(hyyyper_pglite);
  const [
    { id: siege_id } = { id: NaN },
    { id: annexe_id } = { id: NaN },
    { id: annexe_refusee_id } = { id: NaN },
  ] = await pg
    .insert(schema.organizations)
    .values([
      {
        cached_etat_administratif: "A",
        cached_libelle: "siege",
        siret: "12345678900001",
      },
      {
        cached_etat_administratif: "A",
        cached_libelle: "annexe",
        siret: "12345678900002",
      },
      {
        cached_etat_administratif: "A",
        cached_libelle: "annexe-refusee",
        siret: "12345678900003",
      },
      {
        cached_etat_administratif: "F",
        cached_libelle: "annexe-fermee",
        siret: "12345678900004",
      },
      { cached_libelle: "voisin", siret: "98765432100001" },
    ])
    .returning({ id: schema.organizations.id });
  await pg.insert(schema.email_domains).values({
    domain: "unicorn.xyz",
    organization_id: annexe_refusee_id,
    verification_type: EmailDomainVerificationEnum.enum.refused,
  });
  await pg.insert(schema.users_organizations).values({
    organization_id: annexe_id,
    user_id: await create_adora_pony_user(pg),
    verification_type: LinkEnum.enum.domain_not_verified_yet,
  });

  const html = await (
    await siren_server(moderator).request(
      `/${siege_id}/domains/siren?domain=unicorn.xyz`,
    )
  ).text();

  expect(
    [...html.matchAll(/<tr aria-label="[^"]*">.*?<\/tr>/gs)].map(([row]) => ({
      checkbox: /<input[^>]*>/.exec(row)?.[0].match(/checked|disabled/g) ?? [],
      text: row
        .replace(/<[^>]+>/g, " ")
        .replace(/\s+/g, " ")
        .trim(),
    })),
  ).toEqual([
    {
      checkbox: ["checked", "disabled"],
      text: "siege (cette organisation) 12345678900001 active absent 0",
    },
    { checkbox: [], text: "annexe 12345678900002 active absent 1" },
    {
      checkbox: ["disabled"],
      text: "annexe-refusee 12345678900003 active refused (conservé) 0",
    },
    { checkbox: [], text: "annexe-fermee 12345678900004 fermée absent 0" },
  ]);
});

test("PUT /organizations/:id/domains with the siren scope verifies the domain on the chosen organizations, keeps their own decisions and journals where it came from", async () => {
  const moderator = await insert_moderateur(hyyyper_pglite);
  const [
    { id: siege_id } = { id: NaN },
    { id: annexe_id } = { id: NaN },
    { id: annexe_refusee_id } = { id: NaN },
  ] = await pg
    .insert(schema.organizations)
    .values([
      { cached_libelle: "siege", siret: "12345678900001" },
      { cached_libelle: "annexe", siret: "12345678900002" },
      { cached_libelle: "annexe-refusee", siret: "12345678900003" },
      { cached_libelle: "annexe-non-choisie", siret: "12345678900004" },
      { cached_libelle: "voisin", siret: "98765432100001" },
    ])
    .returning({ id: schema.organizations.id });
  await pg.insert(schema.email_domains).values({
    domain: "siren.xyz",
    organization_id: annexe_refusee_id,
    verification_type: EmailDomainVerificationEnum.enum.refused,
  });
  const server = siren_server(moderator);

  const response = await put_siren_domain(server, siege_id, [
    annexe_id,
    annexe_refusee_id,
  ]);

  expect(response.status).toBe(200);
  expect(JSON.parse(response.headers.get("HX-Trigger") ?? "")).toEqual({
    DOMAIN_UPDATED: {},
    MEMBERS_UPDATED: {},
    notify: {
      message:
        "2 organisations mises à jour, 0 membre promu, 1 ignorée (domaine déjà qualifié)",
      title: "Domaine siren.xyz ajouté au SIREN",
      variant: "success",
    },
  });
  expect(
    await pg.query.email_domains.findMany({
      columns: { organization_id: true, verification_type: true },
      orderBy: asc(schema.email_domains.organization_id),
    }),
  ).toEqual([
    { organization_id: siege_id, verification_type: "verified" },
    { organization_id: annexe_id, verification_type: "verified" },
    { organization_id: annexe_refusee_id, verification_type: "refused" },
  ]);
  expect({
    annexe: await history_rows(server, annexe_id),
    siege: await history_rows(server, siege_id),
  }).toEqual({
    annexe: [
      `01/01/2222 01:00:00 ${moderator.email} Domaine siren.xyz vérifié (verified) ↳ Suite à : Domaine siren.xyz vérifié (verified) sur siege (12345678900001) par ${moderator.email}`,
    ],
    siege: [
      `01/01/2222 01:00:00 ${moderator.email} Domaine siren.xyz vérifié (verified) annexe (12345678900002) : Domaine siren.xyz vérifié (verified)`,
    ],
  });
});

test("PUT /organizations/:id/domains with the siren scope leaves an origin that already holds the verified domain untouched and links the siblings to its verification", async () => {
  const moderator = await insert_moderateur(hyyyper_pglite);
  const [{ id: siege_id } = { id: NaN }, { id: annexe_id } = { id: NaN }] =
    await pg
      .insert(schema.organizations)
      .values([
        { cached_libelle: "siege", siret: "12345678900001" },
        { cached_libelle: "annexe", siret: "12345678900002" },
      ])
      .returning({ id: schema.organizations.id });
  const server = siren_server(moderator);
  await put_siren_domain(server, siege_id, []);

  const response = await put_siren_domain(server, siege_id, [annexe_id]);

  expect(JSON.parse(response.headers.get("HX-Trigger") ?? "").notify).toEqual({
    message: "1 organisation mise à jour, 0 membre promu",
    title: "Domaine siren.xyz ajouté au SIREN",
    variant: "success",
  });
  expect({
    annexe: await history_rows(server, annexe_id),
    siege: await history_rows(server, siege_id),
  }).toEqual({
    annexe: [
      `01/01/2222 01:00:00 ${moderator.email} Domaine siren.xyz vérifié (verified) ↳ Suite à : Domaine siren.xyz vérifié (verified) sur siege (12345678900001) par ${moderator.email}`,
    ],
    siege: [
      `01/01/2222 01:00:00 ${moderator.email} Domaine siren.xyz vérifié (verified) annexe (12345678900002) : Domaine siren.xyz vérifié (verified)`,
    ],
  });
});

test("PUT /organizations/:id/domains with the siren scope changes nothing when one organization fails", async () => {
  const moderator = await insert_moderateur(hyyyper_pglite);
  const [
    { id: siege_id } = { id: NaN },
    { id: annexe_en_panne_id } = { id: NaN },
  ] = await pg
    .insert(schema.organizations)
    .values([
      { cached_libelle: "siege", siret: "12345678900001" },
      { cached_libelle: "annexe-en-panne", siret: "12345678900002" },
    ])
    .returning({ id: schema.organizations.id });
  await client.exec(`
    CREATE FUNCTION annexe_en_panne() RETURNS trigger LANGUAGE plpgsql AS $$
    BEGIN
      IF NEW.organization_id = ${annexe_en_panne_id} THEN RAISE EXCEPTION 'annexe en panne'; END IF;
      RETURN NEW;
    END $$;
    CREATE TRIGGER annexe_en_panne BEFORE INSERT ON email_domains
      FOR EACH ROW EXECUTE FUNCTION annexe_en_panne();
  `);

  try {
    const response = await put_siren_domain(siren_server(moderator), siege_id, [
      annexe_en_panne_id,
    ]);

    expect(response.status).toBe(500);
    expect({
      activity_logs: await pg.query.activity_logs.findMany(),
      email_domains: await pg.query.email_domains.findMany(),
    }).toEqual({ activity_logs: [], email_domains: [] });
  } finally {
    await client.exec(`
      DROP TRIGGER annexe_en_panne ON email_domains;
      DROP FUNCTION annexe_en_panne();
    `);
  }
});

test("PUT /organizations/:id/domains with the siren scope refuses an organization outside the siren and changes nothing", async () => {
  const moderator = await insert_moderateur(hyyyper_pglite);
  const [{ id: siege_id } = { id: NaN }, { id: voisin_id } = { id: NaN }] =
    await pg
      .insert(schema.organizations)
      .values([
        { cached_libelle: "siege", siret: "12345678900001" },
        { cached_libelle: "voisin", siret: "98765432100001" },
      ])
      .returning({ id: schema.organizations.id });

  const response = await put_siren_domain(siren_server(moderator), siege_id, [
    voisin_id,
  ]);

  expect({
    body: await response.text(),
    email_domains: await pg.query.email_domains.findMany(),
    status: response.status,
  }).toEqual({
    body: `Organisations hors du SIREN : ${voisin_id}`,
    email_domains: [],
    status: 400,
  });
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
