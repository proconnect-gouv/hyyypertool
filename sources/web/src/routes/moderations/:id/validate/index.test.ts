//

import { set_userinfo } from "#src/middleware/auth";
import { set_config } from "#src/middleware/config";
import { set_crisp_client } from "#src/middleware/crisp";
import {
  set_identite_pg,
  set_identite_pg_client,
} from "#src/middleware/identite-pg";
import { set_identite_runtime } from "#src/middleware/identite-runtime";
import { cartesian } from "#src/testing";
import { schema } from "@~/identite-proconnect/database";
import {
  create_adora_pony_moderation,
  create_adora_pony_user,
  create_unicorn_organization,
} from "@~/identite-proconnect/database/seed/unicorn";
import {
  client,
  empty_database,
  migrate,
  pg,
} from "@~/identite-proconnect/database/testing";
import { VerificationTypeSchema } from "@~/identite-proconnect/types";
import {
  beforeAll,
  beforeEach,
  expect,
  mock,
  setSystemTime,
  test,
} from "bun:test";
import { and, eq } from "drizzle-orm";
import { Hono } from "hono";
import assert from "node:assert/strict";
import app from "./index";

//

beforeAll(migrate);
beforeEach(empty_database);

//

const cases = cartesian({
  add_domain: ["true", "false", undefined] as const,
  add_member: ["AS_INTERNAL", "AS_EXTERNAL"] as const,
  send_notification: ["true", "false", undefined] as const,
  verification_type: ["", undefined] as const,
});

test.each(cases)(
  "PATCH /moderations/:id/validate marks moderation as validated (%p)",
  async ({ add_domain, add_member, send_notification, verification_type }) => {
    setSystemTime(new Date("2222-11-10T00:00:00.000Z"));
    await create_unicorn_organization(pg);
    await create_adora_pony_user(pg);
    const moderation_id = await create_adora_pony_moderation(pg, {
      type: "💼",
    });

    const body = new URLSearchParams();
    if (add_domain !== undefined) body.append("add_domain", add_domain);
    body.append("add_member", add_member);
    if (send_notification !== undefined)
      body.append("send_notification", send_notification);
    if (verification_type !== undefined)
      body.append("verification_type", verification_type);

    const mock_crisp = {
      create_conversation: mock().mockResolvedValue({
        session_id: "session_test",
      }),
      get_user: mock().mockResolvedValue({
        user_id: "operator-123",
        nickname: "Anaïs T.",
      }),
      send_message: mock().mockResolvedValue(undefined),
      mark_conversation_as_resolved: mock().mockResolvedValue(undefined),
    };

    setSystemTime(new Date("2222-11-11T00:00:00.000Z"));
    const response = await new Hono()
      .use(
        set_config({
          ALLOWED_USERS: "admin@example.com",
          API_AUTH_URL: "http://crisp.localhost",
        }),
      )
      .use(set_identite_pg(pg))
      .use(set_identite_pg_client(client as any))
      .use(set_crisp_client(mock_crisp as any))
      .use(set_userinfo({ email: "admin@example.com", sub: "admin-sub" }))
      .use(set_identite_runtime())
      .route("/:id/validate", app)
      .request(`/${moderation_id}/validate`, {
        method: "PATCH",
        body,
        headers: { "hx-request": "true" },
      });
    if (!response.ok) await expect(response.json()).resolves.toBeUndefined();
    expect(response.status).toBe(200);
    expect(response.headers.get("HX-Trigger")).toBe(
      [
        "MODERATION_UPDATED",
        "MEMBERS_UPDATED",
        add_domain === "true" && "DOMAIN_UPDATED",
        send_notification === "true" && "MODERATION_EMAIL_UPDATED",
        "AUTO_GO_BACK_EVENT",
      ]
        .filter(Boolean)
        .join(", "),
    );

    const moderation = await pg.query.moderations.findFirst({
      where: (table, { eq }) => eq(table.id, moderation_id),
    });

    expect(moderation).toEqual({
      comment: `7979472000000 admin@example.com | Validé par admin@example.com | Raison : "Raison transmise par mail"`,
      created_at: "2222-11-10 00:00:00+00",
      id: 1,
      moderated_at: "2222-11-11 00:00:00+00",
      moderated_by: "admin@example.com",
      organization_id: 1,
      sp_name: null,
      status: "accepted",
      ticket_id: send_notification === "true" ? "session_test" : null,
      type: "💼",
      user_id: 1,
      allow_editing: false,
      end_user_reason: "Raison transmise par mail",
    });

    assert.ok(moderation);
    const link = await pg.query.users_organizations.findFirst({
      where: and(eq(schema.users_organizations.user_id, moderation.user_id)),
    });

    expect(link).toEqual({
      created_at: "2222-11-11 00:00:00+00",
      is_external: add_member === "AS_EXTERNAL",
      organization_id: 1,
      updated_at: "2222-11-11 00:00:00+00",
      user_id: 1,
      verification_type: "domain",
      verified_at: "2222-11-11 00:00:00+00",
    });

    if (send_notification === "true") {
      expect(mock_crisp.get_user).toHaveBeenCalledWith({
        email: "admin@example.com",
      });
      expect(mock_crisp.send_message).toHaveBeenCalledWith({
        session_id: "session_test",
        content: expect.stringContaining("a été validé"),
        user: { user_id: "operator-123", nickname: "Anaïs T." },
      });
      expect(mock_crisp.mark_conversation_as_resolved).toHaveBeenCalledWith({
        session_id: "session_test",
      });
    }
  },
);

test("PATCH /moderations/:id/validate replaces a legacy Zammad ticket with a new Crisp conversation", async () => {
  await create_unicorn_organization(pg);
  await create_adora_pony_user(pg);
  const moderation_id = await create_adora_pony_moderation(pg, {
    ticket_id: "12345",
    type: "💼",
  });

  const mock_crisp = {
    create_conversation: mock().mockResolvedValue({
      session_id: "session_new",
    }),
    get_user: mock().mockResolvedValue({
      user_id: "operator-123",
      nickname: "Anaïs T.",
    }),
    send_message: mock().mockResolvedValue(undefined),
    mark_conversation_as_resolved: mock().mockResolvedValue(undefined),
  };

  const response = await new Hono()
    .use(
      set_config({
        ALLOWED_USERS: "admin@example.com",
        API_AUTH_URL: "http://crisp.localhost",
      }),
    )
    .use(set_identite_pg(pg))
    .use(set_identite_pg_client(client as any))
    .use(set_crisp_client(mock_crisp as any))
    .use(set_userinfo({ email: "admin@example.com", sub: "admin-sub" }))
    .use(set_identite_runtime())
    .route("/:id/validate", app)
    .request(`/${moderation_id}/validate`, {
      method: "PATCH",
      body: new URLSearchParams({
        add_member: "AS_INTERNAL",
        send_notification: "true",
      }),
    });

  expect(response.status).toBe(200);
  expect(mock_crisp.create_conversation).toHaveBeenCalledTimes(1);
  expect(mock_crisp.send_message).toHaveBeenCalledWith({
    session_id: "session_new",
    content: expect.stringContaining("a été validé"),
    user: { user_id: "operator-123", nickname: "Anaïs T." },
  });

  const moderation = await pg.query.moderations.findFirst({
    where: (table, { eq }) => eq(table.id, moderation_id),
  });
  expect(moderation).toMatchObject({
    status: "accepted",
    ticket_id: "session_new",
  });
});

test("PATCH /moderations/:id/validate succeeds when user is already linked to organization", async () => {
  const organization_id = await create_unicorn_organization(pg);
  const user_id = await create_adora_pony_user(pg);
  const moderation_id = await create_adora_pony_moderation(pg, {
    type: "💼",
  });

  // Pre-link user to organization
  await pg.insert(schema.users_organizations).values({
    organization_id,
    user_id,
    is_external: true,
    verification_type: VerificationTypeSchema.enum.domain_not_verified_yet,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  });

  const mock_crisp = {
    create_conversation: mock().mockResolvedValue({
      session_id: "session_test",
    }),
    send_message: mock().mockResolvedValue(undefined),
    mark_conversation_as_resolved: mock().mockResolvedValue(undefined),
  };

  const response = await new Hono()
    .use(set_config({ ALLOWED_USERS: "admin@example.com" }))
    .use(set_identite_pg(pg))
    .use(set_identite_pg_client(client as any))
    .use(set_crisp_client(mock_crisp as any))
    .use(set_userinfo({ email: "admin@example.com", sub: "admin-sub" }))
    .use(set_identite_runtime())
    .route("/:id/validate", app)
    .request(`/${moderation_id}/validate`, {
      method: "PATCH",
      body: new URLSearchParams({ add_member: "AS_INTERNAL" }),
    });

  expect(response.status).toBe(200);

  const link = await pg.query.users_organizations.findFirst({
    where: (table, { and, eq }) =>
      and(
        eq(table.organization_id, organization_id),
        eq(table.user_id, user_id),
      ),
  });

  expect(link?.is_external).toBe(false);

  const activity = await pg.query.activity_logs.findFirst({
    where: (table, { eq }) => eq(table.action, "member.updated"),
  });
  expect(activity).toMatchObject({
    actor_ref: "admin-sub",
    actor_type: "moderator",
    app: "hyyypertool",
    context: {
      inputs: {
        is_external: false,
        verification_type: "domain",
      },
      outcome: {
        previous: {
          is_external: true,
          verification_type: "domain_not_verified_yet",
        },
      },
    },
    organization_id,
    user_id,
  });
});
