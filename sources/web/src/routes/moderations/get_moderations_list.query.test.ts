//

import { computeServicePublicInfo } from "@proconnect-gouv/proconnect.identite/services/organization";
import { schema } from "@~/identite-proconnect/database";
import {
  create_adora_pony_moderation,
  create_adora_pony_user,
  create_unicorn_organization,
} from "@~/identite-proconnect/database/seed/unicorn";
import {
  empty_database,
  migrate,
  pg,
} from "@~/identite-proconnect/database/testing";
import { beforeAll, beforeEach, expect, setSystemTime, test } from "bun:test";
import { get_moderations_list } from "./get_moderations_list.query";
import { parse_q } from "./parse_q";

//

beforeAll(migrate);
beforeEach(empty_database);

beforeAll(() => {
  setSystemTime(new Date("2222-01-01T00:00:00.000Z"));
});

//

test("get moderations list with basic search", async () => {
  await create_unicorn_organization(pg);
  await create_adora_pony_user(pg);
  await create_adora_pony_moderation(pg, {
    type: "non_verified_domain",
  });

  const result = await get_moderations_list(pg, {
    search: [],
  });

  expect(result).toMatchInlineSnapshot(`
    {
      "count": 1,
      "moderations": [
        {
          "created_at": "2222-01-01 00:00:00+00",
          "id": 1,
          "moderated_at": null,
          "organization": {
            "siret": "🦄 siret",
          },
          "sp_name": null,
          "status": "unknown",
          "type": "non_verified_domain",
          "user": {
            "email": "adora.pony@unicorn.xyz",
            "family_name": "Pony",
            "given_name": "Adora",
          },
        },
      ],
    }
  `);
});

test("filters by email search", async () => {
  await create_unicorn_organization(pg);
  await create_adora_pony_user(pg);
  await create_adora_pony_moderation(pg, { type: "" });

  const result = await get_moderations_list(pg, {
    search: parse_q("email:adora"),
  });

  expect(result).toMatchInlineSnapshot(`
    {
      "count": 1,
      "moderations": [
        {
          "created_at": "2222-01-01 00:00:00+00",
          "id": 1,
          "moderated_at": null,
          "organization": {
            "siret": "🦄 siret",
          },
          "sp_name": null,
          "status": "unknown",
          "type": "",
          "user": {
            "email": "adora.pony@unicorn.xyz",
            "family_name": "Pony",
            "given_name": "Adora",
          },
        },
      ],
    }
  `);
});

test("filters by siret search", async () => {
  await create_unicorn_organization(pg);
  await create_adora_pony_user(pg);
  await create_adora_pony_moderation(pg, { type: "" });

  const result = await get_moderations_list(pg, {
    search: parse_q('siret:"🦄 siret"'),
  });

  expect(result).toMatchInlineSnapshot(`
    {
      "count": 1,
      "moderations": [
        {
          "created_at": "2222-01-01 00:00:00+00",
          "id": 1,
          "moderated_at": null,
          "organization": {
            "siret": "🦄 siret",
          },
          "sp_name": null,
          "status": "unknown",
          "type": "",
          "user": {
            "email": "adora.pony@unicorn.xyz",
            "family_name": "Pony",
            "given_name": "Adora",
          },
        },
      ],
    }
  `);
});

test("shows all moderations when no status filter", async () => {
  await create_unicorn_organization(pg);
  await create_adora_pony_user(pg);

  // Create a moderated (archived) moderation
  await create_adora_pony_moderation(pg, {
    type: "",
    moderated_at: "2222-01-01T00:00:00.000Z",
  });

  // Create an unmoderated moderation
  await create_adora_pony_moderation(pg, { type: "" });

  const result = await get_moderations_list(pg, {
    search: [],
  });

  expect(result).toMatchInlineSnapshot(`
    {
      "count": 2,
      "moderations": [
        {
          "created_at": "2222-01-01 00:00:00+00",
          "id": 1,
          "moderated_at": "2222-01-01 00:00:00+00",
          "organization": {
            "siret": "🦄 siret",
          },
          "sp_name": null,
          "status": "unknown",
          "type": "",
          "user": {
            "email": "adora.pony@unicorn.xyz",
            "family_name": "Pony",
            "given_name": "Adora",
          },
        },
        {
          "created_at": "2222-01-01 00:00:00+00",
          "id": 2,
          "moderated_at": null,
          "organization": {
            "siret": "🦄 siret",
          },
          "sp_name": null,
          "status": "unknown",
          "type": "",
          "user": {
            "email": "adora.pony@unicorn.xyz",
            "family_name": "Pony",
            "given_name": "Adora",
          },
        },
      ],
    }
  `);
});

test("includes archived moderations when show_archived is true", async () => {
  await create_unicorn_organization(pg);
  await create_adora_pony_user(pg);

  await create_adora_pony_moderation(pg, {
    type: "",
    moderated_at: "2222-01-01T00:00:00.000Z",
  });

  const result = await get_moderations_list(pg, {
    search: parse_q("is:processed"),
  });

  expect(result).toMatchInlineSnapshot(`
    {
      "count": 1,
      "moderations": [
        {
          "created_at": "2222-01-01 00:00:00+00",
          "id": 1,
          "moderated_at": "2222-01-01 00:00:00+00",
          "organization": {
            "siret": "🦄 siret",
          },
          "sp_name": null,
          "status": "unknown",
          "type": "",
          "user": {
            "email": "adora.pony@unicorn.xyz",
            "family_name": "Pony",
            "given_name": "Adora",
          },
        },
      ],
    }
  `);
});

test("filters by moderated_by search", async () => {
  await create_unicorn_organization(pg);
  await create_adora_pony_user(pg);

  // Create a moderation with moderated_by
  await create_adora_pony_moderation(pg, {
    type: "",
    moderated_at: "2222-01-01T00:00:00.000Z",
    moderated_by: "admin@example.com",
  });

  // Create another moderation with different moderator
  await create_adora_pony_moderation(pg, {
    type: "",
    moderated_at: "2222-01-01T00:00:00.000Z",
    moderated_by: "other@example.com",
  });

  const result = await get_moderations_list(pg, {
    search: parse_q("by:admin is:processed"),
  });

  expect(result).toMatchInlineSnapshot(`
    {
      "count": 1,
      "moderations": [
        {
          "created_at": "2222-01-01 00:00:00+00",
          "id": 1,
          "moderated_at": "2222-01-01 00:00:00+00",
          "organization": {
            "siret": "🦄 siret",
          },
          "sp_name": null,
          "status": "unknown",
          "type": "",
          "user": {
            "email": "adora.pony@unicorn.xyz",
            "family_name": "Pony",
            "given_name": "Adora",
          },
        },
      ],
    }
  `);
});

test("excludes moderations by service name", async () => {
  await create_unicorn_organization(pg);
  await create_adora_pony_user(pg);

  await create_adora_pony_moderation(pg, { type: "", sp_name: "App1" });
  await create_adora_pony_moderation(pg, { type: "", sp_name: "App2" });
  await create_adora_pony_moderation(pg, { type: "", sp_name: null });

  const result = await get_moderations_list(pg, {
    search: parse_q("-service:App1"),
  });

  expect(result).toMatchInlineSnapshot(`
    {
      "count": 2,
      "moderations": [
        {
          "created_at": "2222-01-01 00:00:00+00",
          "id": 2,
          "moderated_at": null,
          "organization": {
            "siret": "🦄 siret",
          },
          "sp_name": "App2",
          "status": "unknown",
          "type": "",
          "user": {
            "email": "adora.pony@unicorn.xyz",
            "family_name": "Pony",
            "given_name": "Adora",
          },
        },
        {
          "created_at": "2222-01-01 00:00:00+00",
          "id": 3,
          "moderated_at": null,
          "organization": {
            "siret": "🦄 siret",
          },
          "sp_name": null,
          "status": "unknown",
          "type": "",
          "user": {
            "email": "adora.pony@unicorn.xyz",
            "family_name": "Pony",
            "given_name": "Adora",
          },
        },
      ],
    }
  `);
});

test("excludes multiple services by name", async () => {
  await create_unicorn_organization(pg);
  await create_adora_pony_user(pg);

  await create_adora_pony_moderation(pg, { type: "", sp_name: "App1" });
  await create_adora_pony_moderation(pg, { type: "", sp_name: "App2" });
  await create_adora_pony_moderation(pg, { type: "", sp_name: "App3" });

  const result = await get_moderations_list(pg, {
    search: parse_q("-service:App1 -service:App2"),
  });

  expect(result).toMatchInlineSnapshot(`
    {
      "count": 1,
      "moderations": [
        {
          "created_at": "2222-01-01 00:00:00+00",
          "id": 3,
          "moderated_at": null,
          "organization": {
            "siret": "🦄 siret",
          },
          "sp_name": "App3",
          "status": "unknown",
          "type": "",
          "user": {
            "email": "adora.pony@unicorn.xyz",
            "family_name": "Pony",
            "given_name": "Adora",
          },
        },
      ],
    }
  `);
});

test("excludes moderations without a service name", async () => {
  await create_unicorn_organization(pg);
  await create_adora_pony_user(pg);

  await create_adora_pony_moderation(pg, { type: "", sp_name: "App1" });
  await create_adora_pony_moderation(pg, { type: "", sp_name: null });

  const result = await get_moderations_list(pg, {
    search: parse_q('-service:""'),
  });

  expect(result).toMatchInlineSnapshot(`
    {
      "count": 1,
      "moderations": [
        {
          "created_at": "2222-01-01 00:00:00+00",
          "id": 1,
          "moderated_at": null,
          "organization": {
            "siret": "🦄 siret",
          },
          "sp_name": "App1",
          "status": "unknown",
          "type": "",
          "user": {
            "email": "adora.pony@unicorn.xyz",
            "family_name": "Pony",
            "given_name": "Adora",
          },
        },
      ],
    }
  `);
});

test("excludes both named services and null service names", async () => {
  await create_unicorn_organization(pg);
  await create_adora_pony_user(pg);

  await create_adora_pony_moderation(pg, { type: "", sp_name: "App1" });
  await create_adora_pony_moderation(pg, { type: "", sp_name: "App2" });
  await create_adora_pony_moderation(pg, { type: "", sp_name: null });

  const result = await get_moderations_list(pg, {
    search: parse_q('-service:"" -service:App1'),
  });

  expect(result).toMatchInlineSnapshot(`
    {
      "count": 1,
      "moderations": [
        {
          "created_at": "2222-01-01 00:00:00+00",
          "id": 2,
          "moderated_at": null,
          "organization": {
            "siret": "🦄 siret",
          },
          "sp_name": "App2",
          "status": "unknown",
          "type": "",
          "user": {
            "email": "adora.pony@unicorn.xyz",
            "family_name": "Pony",
            "given_name": "Adora",
          },
        },
      ],
    }
  `);
});

test("filters to only named service (service:App1)", async () => {
  await create_unicorn_organization(pg);
  await create_adora_pony_user(pg);

  await create_adora_pony_moderation(pg, { type: "", sp_name: "App1" });
  await create_adora_pony_moderation(pg, { type: "", sp_name: "App2" });
  await create_adora_pony_moderation(pg, { type: "", sp_name: null });

  const result = await get_moderations_list(pg, {
    search: parse_q("service:App1"),
  });

  expect(result).toMatchInlineSnapshot(`
    {
      "count": 1,
      "moderations": [
        {
          "created_at": "2222-01-01 00:00:00+00",
          "id": 1,
          "moderated_at": null,
          "organization": {
            "siret": "🦄 siret",
          },
          "sp_name": "App1",
          "status": "unknown",
          "type": "",
          "user": {
            "email": "adora.pony@unicorn.xyz",
            "family_name": "Pony",
            "given_name": "Adora",
          },
        },
      ],
    }
  `);
});

test('filters to only null service name (service:"")', async () => {
  await create_unicorn_organization(pg);
  await create_adora_pony_user(pg);

  await create_adora_pony_moderation(pg, { type: "", sp_name: "App1" });
  await create_adora_pony_moderation(pg, { type: "", sp_name: null });

  const result = await get_moderations_list(pg, {
    search: parse_q('service:""'),
  });

  expect(result).toMatchInlineSnapshot(`
    {
      "count": 1,
      "moderations": [
        {
          "created_at": "2222-01-01 00:00:00+00",
          "id": 2,
          "moderated_at": null,
          "organization": {
            "siret": "🦄 siret",
          },
          "sp_name": null,
          "status": "unknown",
          "type": "",
          "user": {
            "email": "adora.pony@unicorn.xyz",
            "family_name": "Pony",
            "given_name": "Adora",
          },
        },
      ],
    }
  `);
});

test("filters to multiple named services (service:App1 service:App2)", async () => {
  await create_unicorn_organization(pg);
  await create_adora_pony_user(pg);

  await create_adora_pony_moderation(pg, { type: "", sp_name: "App1" });
  await create_adora_pony_moderation(pg, { type: "", sp_name: "App2" });
  await create_adora_pony_moderation(pg, { type: "", sp_name: "App3" });

  const result = await get_moderations_list(pg, {
    search: parse_q("service:App1 service:App2"),
  });

  expect(result).toMatchInlineSnapshot(`
    {
      "count": 2,
      "moderations": [
        {
          "created_at": "2222-01-01 00:00:00+00",
          "id": 1,
          "moderated_at": null,
          "organization": {
            "siret": "🦄 siret",
          },
          "sp_name": "App1",
          "status": "unknown",
          "type": "",
          "user": {
            "email": "adora.pony@unicorn.xyz",
            "family_name": "Pony",
            "given_name": "Adora",
          },
        },
        {
          "created_at": "2222-01-01 00:00:00+00",
          "id": 2,
          "moderated_at": null,
          "organization": {
            "siret": "🦄 siret",
          },
          "sp_name": "App2",
          "status": "unknown",
          "type": "",
          "user": {
            "email": "adora.pony@unicorn.xyz",
            "family_name": "Pony",
            "given_name": "Adora",
          },
        },
      ],
    }
  `);
});

test("is:accepted returns only accepted moderations", async () => {
  await create_unicorn_organization(pg);
  await create_adora_pony_user(pg);

  await create_adora_pony_moderation(pg, { type: "non_verified_domain" });
  await create_adora_pony_moderation(pg, {
    type: "non_verified_domain",
    moderated_at: "2222-01-01T00:00:00.000Z",
    status: "accepted",
  });
  await create_adora_pony_moderation(pg, {
    type: "organization_join_block",
    moderated_at: "2222-01-01T00:00:00.000Z",
    status: "rejected",
  });

  const result = await get_moderations_list(pg, {
    search: parse_q("is:accepted"),
  });

  expect(result).toMatchInlineSnapshot(`
    {
      "count": 1,
      "moderations": [
        {
          "created_at": "2222-01-01 00:00:00+00",
          "id": 2,
          "moderated_at": "2222-01-01 00:00:00+00",
          "organization": {
            "siret": "🦄 siret",
          },
          "sp_name": null,
          "status": "accepted",
          "type": "non_verified_domain",
          "user": {
            "email": "adora.pony@unicorn.xyz",
            "family_name": "Pony",
            "given_name": "Adora",
          },
        },
      ],
    }
  `);
});

test("is:rejected returns only rejected moderations", async () => {
  await create_unicorn_organization(pg);
  await create_adora_pony_user(pg);

  await create_adora_pony_moderation(pg, { type: "non_verified_domain" });
  await create_adora_pony_moderation(pg, {
    type: "non_verified_domain",
    moderated_at: "2222-01-01T00:00:00.000Z",
    status: "accepted",
  });
  await create_adora_pony_moderation(pg, {
    type: "organization_join_block",
    moderated_at: "2222-01-01T00:00:00.000Z",
    status: "rejected",
  });

  const result = await get_moderations_list(pg, {
    search: parse_q("is:rejected"),
  });

  expect(result).toMatchInlineSnapshot(`
    {
      "count": 1,
      "moderations": [
        {
          "created_at": "2222-01-01 00:00:00+00",
          "id": 3,
          "moderated_at": "2222-01-01 00:00:00+00",
          "organization": {
            "siret": "🦄 siret",
          },
          "sp_name": null,
          "status": "rejected",
          "type": "organization_join_block",
          "user": {
            "email": "adora.pony@unicorn.xyz",
            "family_name": "Pony",
            "given_name": "Adora",
          },
        },
      ],
    }
  `);
});

test("is:pending returns only unprocessed moderations", async () => {
  await create_unicorn_organization(pg);
  await create_adora_pony_user(pg);

  await create_adora_pony_moderation(pg, { type: "non_verified_domain" });
  await create_adora_pony_moderation(pg, {
    type: "non_verified_domain",
    moderated_at: "2222-01-01T00:00:00.000Z",
    status: "accepted",
  });
  await create_adora_pony_moderation(pg, {
    type: "organization_join_block",
    moderated_at: "2222-01-01T00:00:00.000Z",
    status: "rejected",
  });

  const result = await get_moderations_list(pg, {
    search: parse_q("is:pending"),
  });

  expect(result).toMatchInlineSnapshot(`
    {
      "count": 1,
      "moderations": [
        {
          "created_at": "2222-01-01 00:00:00+00",
          "id": 1,
          "moderated_at": null,
          "organization": {
            "siret": "🦄 siret",
          },
          "sp_name": null,
          "status": "unknown",
          "type": "non_verified_domain",
          "user": {
            "email": "adora.pony@unicorn.xyz",
            "family_name": "Pony",
            "given_name": "Adora",
          },
        },
      ],
    }
  `);
});

test("is:processed returns accepted and rejected moderations, not pending", async () => {
  await create_unicorn_organization(pg);
  await create_adora_pony_user(pg);

  await create_adora_pony_moderation(pg, { type: "non_verified_domain" });
  await create_adora_pony_moderation(pg, {
    type: "non_verified_domain",
    moderated_at: "2222-01-01T00:00:00.000Z",
    status: "accepted",
  });
  await create_adora_pony_moderation(pg, {
    type: "organization_join_block",
    moderated_at: "2222-01-01T00:00:00.000Z",
    status: "rejected",
  });

  const result = await get_moderations_list(pg, {
    search: parse_q("is:processed"),
  });

  expect(result).toMatchInlineSnapshot(`
    {
      "count": 2,
      "moderations": [
        {
          "created_at": "2222-01-01 00:00:00+00",
          "id": 2,
          "moderated_at": "2222-01-01 00:00:00+00",
          "organization": {
            "siret": "🦄 siret",
          },
          "sp_name": null,
          "status": "accepted",
          "type": "non_verified_domain",
          "user": {
            "email": "adora.pony@unicorn.xyz",
            "family_name": "Pony",
            "given_name": "Adora",
          },
        },
        {
          "created_at": "2222-01-01 00:00:00+00",
          "id": 3,
          "moderated_at": "2222-01-01 00:00:00+00",
          "organization": {
            "siret": "🦄 siret",
          },
          "sp_name": null,
          "status": "rejected",
          "type": "organization_join_block",
          "user": {
            "email": "adora.pony@unicorn.xyz",
            "family_name": "Pony",
            "given_name": "Adora",
          },
        },
      ],
    }
  `);
});

test("-is:accepted lists pending and rejected moderations", async () => {
  await create_unicorn_organization(pg);
  await create_adora_pony_user(pg);
  await create_adora_pony_moderation(pg, { type: "non_verified_domain" });
  await create_adora_pony_moderation(pg, {
    moderated_at: "2222-01-01T00:00:00.000Z",
    status: "accepted",
    type: "non_verified_domain",
  });
  await create_adora_pony_moderation(pg, {
    moderated_at: "2222-01-01T00:00:00.000Z",
    status: "rejected",
    type: "organization_join_block",
  });

  const result = await get_moderations_list(pg, {
    search: parse_q("-is:accepted"),
  });

  expect(result).toMatchObject({
    count: 2,
    moderations: [{ id: 1 }, { id: 3 }],
  });
});

test("is:pending is:accepted lists pending or accepted moderations", async () => {
  await create_unicorn_organization(pg);
  await create_adora_pony_user(pg);
  await create_adora_pony_moderation(pg, { type: "non_verified_domain" });
  await create_adora_pony_moderation(pg, {
    moderated_at: "2222-01-01T00:00:00.000Z",
    status: "accepted",
    type: "non_verified_domain",
  });
  await create_adora_pony_moderation(pg, {
    moderated_at: "2222-01-01T00:00:00.000Z",
    status: "rejected",
    type: "organization_join_block",
  });

  const result = await get_moderations_list(pg, {
    search: parse_q("is:pending is:accepted"),
  });

  expect(result).toMatchObject({
    count: 2,
    moderations: [{ id: 1 }, { id: 2 }],
  });
});

test("is:processed by:admin lists moderations processed by a specific admin", async () => {
  await create_unicorn_organization(pg);
  await create_adora_pony_user(pg);

  await create_adora_pony_moderation(pg, {
    type: "non_verified_domain",
    moderated_at: "2222-01-01T00:00:00.000Z",
    moderated_by: "admin@gov.fr",
    status: "accepted",
  });
  await create_adora_pony_moderation(pg, {
    type: "non_verified_domain",
    moderated_at: "2222-01-01T00:00:00.000Z",
    moderated_by: "other@gov.fr",
    status: "rejected",
  });

  const result = await get_moderations_list(pg, {
    search: parse_q("is:processed by:admin"),
  });

  expect(result).toMatchInlineSnapshot(`
    {
      "count": 1,
      "moderations": [
        {
          "created_at": "2222-01-01 00:00:00+00",
          "id": 1,
          "moderated_at": "2222-01-01 00:00:00+00",
          "organization": {
            "siret": "🦄 siret",
          },
          "sp_name": null,
          "status": "accepted",
          "type": "non_verified_domain",
          "user": {
            "email": "adora.pony@unicorn.xyz",
            "family_name": "Pony",
            "given_name": "Adora",
          },
        },
      ],
    }
  `);
});

test("type:non_verified_domain filters by moderation type", async () => {
  await create_unicorn_organization(pg);
  await create_adora_pony_user(pg);

  await create_adora_pony_moderation(pg, { type: "non_verified_domain" });
  await create_adora_pony_moderation(pg, { type: "organization_join_block" });

  const result = await get_moderations_list(pg, {
    search: parse_q("type:non_verified_domain"),
  });

  expect(result).toMatchInlineSnapshot(`
    {
      "count": 1,
      "moderations": [
        {
          "created_at": "2222-01-01 00:00:00+00",
          "id": 1,
          "moderated_at": null,
          "organization": {
            "siret": "🦄 siret",
          },
          "sp_name": null,
          "status": "unknown",
          "type": "non_verified_domain",
          "user": {
            "email": "adora.pony@unicorn.xyz",
            "family_name": "Pony",
            "given_name": "Adora",
          },
        },
      ],
    }
  `);
});

test("default query (is:pending -type:non_verified_domain) lists pending non-domain moderations", async () => {
  await create_unicorn_organization(pg);
  await create_adora_pony_user(pg);

  await create_adora_pony_moderation(pg, { type: "non_verified_domain" });
  await create_adora_pony_moderation(pg, { type: "organization_join_block" });
  await create_adora_pony_moderation(pg, {
    type: "organization_join_block",
    moderated_at: "2222-01-01T00:00:00.000Z",
    status: "accepted",
  });

  const result = await get_moderations_list(pg, {
    search: parse_q("is:pending -type:non_verified_domain"),
  });

  expect(result).toMatchInlineSnapshot(`
    {
      "count": 1,
      "moderations": [
        {
          "created_at": "2222-01-01 00:00:00+00",
          "id": 2,
          "moderated_at": null,
          "organization": {
            "siret": "🦄 siret",
          },
          "sp_name": null,
          "status": "unknown",
          "type": "organization_join_block",
          "user": {
            "email": "adora.pony@unicorn.xyz",
            "family_name": "Pony",
            "given_name": "Adora",
          },
        },
      ],
    }
  `);
});

test("supports pagination", async () => {
  await create_unicorn_organization(pg);
  await create_adora_pony_user(pg);

  // Create multiple moderations
  await create_adora_pony_moderation(pg, { type: "type_1" });
  await create_adora_pony_moderation(pg, { type: "type_2" });
  await create_adora_pony_moderation(pg, { type: "type_3" });

  // Test first page
  const page1 = await get_moderations_list(pg, {
    search: [],
    pagination: { page: 0, page_size: 2 },
  });

  expect(page1).toMatchInlineSnapshot(`
    {
      "count": 3,
      "moderations": [
        {
          "created_at": "2222-01-01 00:00:00+00",
          "id": 1,
          "moderated_at": null,
          "organization": {
            "siret": "🦄 siret",
          },
          "sp_name": null,
          "status": "unknown",
          "type": "type_1",
          "user": {
            "email": "adora.pony@unicorn.xyz",
            "family_name": "Pony",
            "given_name": "Adora",
          },
        },
        {
          "created_at": "2222-01-01 00:00:00+00",
          "id": 2,
          "moderated_at": null,
          "organization": {
            "siret": "🦄 siret",
          },
          "sp_name": null,
          "status": "unknown",
          "type": "type_2",
          "user": {
            "email": "adora.pony@unicorn.xyz",
            "family_name": "Pony",
            "given_name": "Adora",
          },
        },
      ],
    }
  `);

  // Test second page
  const page2 = await get_moderations_list(pg, {
    search: [],
    pagination: { page: 1, page_size: 2 },
  });

  expect(page2).toMatchInlineSnapshot(`
    {
      "count": 3,
      "moderations": [
        {
          "created_at": "2222-01-01 00:00:00+00",
          "id": 3,
          "moderated_at": null,
          "organization": {
            "siret": "🦄 siret",
          },
          "sp_name": null,
          "status": "unknown",
          "type": "type_3",
          "user": {
            "email": "adora.pony@unicorn.xyz",
            "family_name": "Pony",
            "given_name": "Adora",
          },
        },
      ],
    }
  `);
});

test("org:public keeps only moderations of public service organizations", async () => {
  const user_id = await create_adora_pony_user(pg);
  const organizations = [
    { cached_categorie_juridique: "7210", siret: "21750001600019" },
    {
      cached_categorie_juridique: "7210",
      cached_etat_administratif: "C",
      siret: "21130055300016",
    },
    { cached_categorie_juridique: "5710", siret: "88301031600015" },
    { cached_categorie_juridique: null, siret: "11000201100044" },
  ];
  for (const organization of organizations) {
    const [{ id: organization_id } = { id: NaN }] = await pg
      .insert(schema.organizations)
      .values(organization)
      .returning({ id: schema.organizations.id });
    await pg
      .insert(schema.moderations)
      .values({ organization_id, type: "", user_id });
  }

  const { moderations } = await get_moderations_list(pg, {
    search: parse_q("org:public"),
  });

  expect(moderations.map(({ organization }) => organization.siret)).toEqual(
    organizations
      .filter(
        (organization) =>
          computeServicePublicInfo({
            cached_etat_administratif: null,
            ...organization,
          }).isServicePublic,
      )
      .map(({ siret }) => siret),
  );
  expect(moderations).toHaveLength(1);
});

test.each([
  ["domain:free", ["jean@gmail.com", "jean@Orange.fr"]],
  ["-domain:free", ["jean@unicorn.xyz"]],
])("%s filters on free email providers", async (q, emails) => {
  const organization_id = await create_unicorn_organization(pg);
  for (const email of [
    "jean@gmail.com",
    "jean@unicorn.xyz",
    "jean@Orange.fr",
  ]) {
    const [{ id: user_id } = { id: NaN }] = await pg
      .insert(schema.users)
      .values({
        created_at: new Date().toISOString(),
        email,
        updated_at: new Date().toISOString(),
      })
      .returning({ id: schema.users.id });
    await pg
      .insert(schema.moderations)
      .values({ organization_id, type: "", user_id });
  }

  const { count, moderations } = await get_moderations_list(pg, {
    search: parse_q(q),
  });

  expect({
    count,
    emails: moderations.map(({ user }) => user.email),
  }).toEqual({ count: emails.length, emails });
});

test("a quoted free text matches without its quotes", async () => {
  await create_unicorn_organization(pg);
  await create_adora_pony_user(pg);
  await create_adora_pony_moderation(pg, { type: "" });

  const result = await get_moderations_list(pg, {
    search: parse_q('"🦄 siret"'),
  });

  expect(result).toMatchObject({ count: 1, moderations: [{ id: 1 }] });
});

test("date:2222-01-01 lists moderations created that day in Paris", async () => {
  await create_unicorn_organization(pg);
  await create_adora_pony_user(pg);
  await create_adora_pony_moderation(pg, { type: "" });

  const result = await get_moderations_list(pg, {
    search: parse_q("date:2222-01-01"),
  });

  expect(result).toMatchObject({ count: 1, moderations: [{ id: 1 }] });
});
