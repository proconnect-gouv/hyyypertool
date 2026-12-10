//

import { schema } from "@~/hyyyperbase";
import { empty_database, hyyyper_pglite } from "@~/hyyyperbase/testing";
import {
  insert_admin,
  insert_disabled_user,
} from "@~/hyyyperbase/testing/users";
import { beforeEach, expect, mock, test } from "bun:test";
import { eq } from "drizzle-orm";
import { Hono } from "hono";
import { createMiddleware } from "hono/factory";
import { jsxRenderer } from "hono/jsx-renderer";
import { set_hyyyper_pg } from "../hyyyperbase";
import { set_nonce } from "../nonce";
import { authorized } from "./authorized";
import { set_userinfo } from "./set_userinfo";

//

function set_session(session: { deleteSession: () => void }) {
  return createMiddleware(async ({ set }, next) => {
    set("session", session);
    await next();
  });
}

//

beforeEach(empty_database);

test("should let active database users pass", async () => {
  const admin = await insert_admin(hyyyper_pglite);

  const app = new Hono()
    .onError((e) => {
      throw e;
    })
    .get(
      "/",
      jsxRenderer(),
      set_hyyyper_pg(hyyyper_pglite),
      set_nonce("nonce"),
      set_userinfo({ email: admin.email, sub: admin.sub! }),
      authorized(),
      async ({ text }) => text("✅"),
    );

  const res = await app.request("/");

  expect(await res.text()).toBe("✅");
  expect(res.status).toBe(200);
});

test("should stop disabled database users", async () => {
  await insert_disabled_user(hyyyper_pglite);

  const app = new Hono()
    .onError((e) => {
      throw e;
    })
    .get(
      "/",
      jsxRenderer(),
      set_hyyyper_pg(hyyyper_pglite),
      set_nonce("nonce"),
      set_userinfo({ email: "disabled@yopmail.com", sub: "oidc-sub-disabled" }),
      authorized(),
      async ({ text }) => text("✅"),
    );

  const res = await app.request("/");

  expect(res.status).toBe(401);
  expect(await res.text()).toContain("Accès Non Autorisé");
});

test("should log out any anonymous user and keep the asked page for after login", async () => {
  const session = { deleteSession: mock() };
  const app = new Hono()
    .onError((e) => {
      throw e;
    })
    .all(
      "/users/42",
      jsxRenderer(),
      set_nonce("nonce"),
      set_session(session),
      authorized(),
      async ({ text }) => text("✅"),
    );

  const get = await app.request("/users/42?page=2");
  const post = await app.request("/users/42", { method: "POST" });

  expect({
    get: { location: get.headers.get("location"), status: get.status },
    post: { location: post.headers.get("location"), status: post.status },
  }).toEqual({
    get: { location: "/?redirect_to=%2Fusers%2F42%3Fpage%3D2", status: 302 },
    post: { location: "/", status: 302 },
  });
  expect(session.deleteSession).toHaveBeenCalled();
});

test("should log out hx-request and keep the current page for after login", async () => {
  const session = { deleteSession: mock() };
  const app = new Hono()
    .onError((e) => {
      throw e;
    })
    .get(
      "/users/42/moderations",
      jsxRenderer(),
      set_nonce("nonce"),
      set_session(session),
      authorized(),
      async ({ text }) => text("✅"),
    );

  const res = await app.request("/users/42/moderations", {
    headers: new Headers({
      "hx-current-url": "http://localhost/users/42?page=2",
      "hx-request": "true",
    }),
  });

  expect(res.status).toBe(401);
  expect(await res.text()).toBe("Unauthorized");
  expect(await res.headers.toJSON()).toMatchObject({
    "content-type": "text/plain; charset=UTF-8",
    "hx-location": "/?redirect_to=%2Fusers%2F42%3Fpage%3D2",
  });
  expect(session.deleteSession).toHaveBeenCalled();
});

test("should stop unknown users (not in db)", async () => {
  const app = new Hono()
    .onError((e) => {
      throw e;
    })
    .get(
      "/",
      jsxRenderer(),
      set_hyyyper_pg(hyyyper_pglite),
      set_nonce("nonce"),
      set_userinfo({ email: "verybad@pirate.yargs", sub: "pirate-sub" }),
      authorized(),
      async ({ text }) => text("✅"),
    );

  const res = await app.request("/");

  expect(res.status).toBe(401);
  expect(await res.text()).toContain("Accès Non Autorisé");
});

//
// sub-based lookup tests
//

test("should find user by sub", async () => {
  const admin = await insert_admin(hyyyper_pglite);

  const app = new Hono()
    .onError((e) => {
      throw e;
    })
    .get(
      "/",
      jsxRenderer(),
      set_hyyyper_pg(hyyyper_pglite),
      set_nonce("nonce"),
      set_userinfo({ sub: "oidc-sub-admin", email: admin.email }),
      authorized(),
      async ({ text }) => text("✅"),
    );

  const res = await app.request("/");

  expect(res.status).toBe(200);
  expect(await res.text()).toBe("✅");
});

test("should backfill sub when user found by email", async () => {
  const admin = await insert_admin(hyyyper_pglite);
  // Clear seeded sub to simulate a legacy user without sub
  await hyyyper_pglite
    .update(schema.users)
    .set({ sub: null })
    .where(eq(schema.users.id, admin.id));

  const app = new Hono()
    .onError((e) => {
      throw e;
    })
    .get(
      "/",
      jsxRenderer(),
      set_hyyyper_pg(hyyyper_pglite),
      set_nonce("nonce"),
      set_userinfo({ sub: "new-oidc-sub", email: admin.email }),
      authorized(),
      async ({ text }) => text("✅"),
    );

  const res = await app.request("/");

  expect(res.status).toBe(200);

  const updated = await hyyyper_pglite.query.users.findFirst({
    where: (users, { eq }) => eq(users.id, admin.id),
    columns: { sub: true },
  });
  expect(updated!.sub).toBe("new-oidc-sub");
});

test("should reject when sub matches but email differs", async () => {
  await insert_admin(hyyyper_pglite);

  const app = new Hono()
    .onError((e) => {
      throw e;
    })
    .get(
      "/",
      jsxRenderer(),
      set_hyyyper_pg(hyyyper_pglite),
      set_nonce("nonce"),
      set_userinfo({ sub: "oidc-sub-admin", email: "new-email@omega.gouv.fr" }),
      authorized(),
      async ({ text }) => text("✅"),
    );

  const res = await app.request("/");

  expect(res.status).toBe(401);
  expect(await res.text()).toContain("Accès Non Autorisé");
});

test("should reject disabled user looked up by sub", async () => {
  await insert_disabled_user(hyyyper_pglite);

  const app = new Hono()
    .onError((e) => {
      throw e;
    })
    .get(
      "/",
      jsxRenderer(),
      set_hyyyper_pg(hyyyper_pglite),
      set_nonce("nonce"),
      set_userinfo({ sub: "oidc-sub-disabled", email: "disabled@yopmail.com" }),
      authorized(),
      async ({ text }) => text("✅"),
    );

  const res = await app.request("/");

  expect(res.status).toBe(401);
  expect(await res.text()).toContain("Accès Non Autorisé");
});

test("should reject when different sub tries email fallback on already-bound user", async () => {
  const admin = await insert_admin(hyyyper_pglite);

  const app = new Hono()
    .onError((e) => {
      throw e;
    })
    .get(
      "/",
      jsxRenderer(),
      set_hyyyper_pg(hyyyper_pglite),
      set_nonce("nonce"),
      set_userinfo({ sub: "different-sub", email: "admin@omega.gouv.fr" }),
      authorized(),
      async ({ text }) => text("✅"),
    );

  const res = await app.request("/");

  // find_active_user requires sub IS NULL, so already-bound user is not matched
  expect(res.status).toBe(401);
  expect(await res.text()).toContain("Accès Non Autorisé");

  const updated = await hyyyper_pglite.query.users.findFirst({
    where: (users, { eq }) => eq(users.id, admin.id),
    columns: { sub: true },
  });
  // existing sub is preserved
  expect(updated!.sub).toBe("oidc-sub-admin");
});

test("should reject valid OIDC session with no DB record", async () => {
  const app = new Hono()
    .onError((e) => {
      throw e;
    })
    .get(
      "/",
      jsxRenderer(),
      set_hyyyper_pg(hyyyper_pglite),
      set_nonce("nonce"),
      set_userinfo({ email: "unknown@example.com", sub: "some-sub" }),
      authorized(),
      async ({ text }) => text("✅"),
    );

  const res = await app.request("/");

  expect(res.status).toBe(401);
  expect(await res.text()).toContain("Accès Non Autorisé");
});

test("should populate hyyyper_user after sub-based lookup", async () => {
  const admin = await insert_admin(hyyyper_pglite);

  const app = new Hono()
    .onError((e) => {
      throw e;
    })
    .get(
      "/",
      jsxRenderer(),
      set_hyyyper_pg(hyyyper_pglite),
      set_nonce("nonce"),
      set_userinfo({ sub: "oidc-sub-admin", email: admin.email }),
      authorized(),
      async (c) => c.text(JSON.stringify(c.var.hyyyper_user)),
    );

  const res = await app.request("/");

  expect(res.status).toBe(200);
  const body = JSON.parse(await res.text());
  expect(body).toEqual({
    id: admin.id,
    role: "admin",
    email: "admin@omega.gouv.fr",
  });
});

test("should not backfill sub if already set", async () => {
  const admin = await insert_admin(hyyyper_pglite);

  const app = new Hono()
    .onError((e) => {
      throw e;
    })
    .get(
      "/",
      jsxRenderer(),
      set_hyyyper_pg(hyyyper_pglite),
      set_nonce("nonce"),
      set_userinfo({ sub: "oidc-sub-admin", email: admin.email }),
      authorized(),
      async ({ text }) => text("✅"),
    );

  const res = await app.request("/");

  expect(res.status).toBe(200);

  const updated = await hyyyper_pglite.query.users.findFirst({
    where: (users, { eq }) => eq(users.id, admin.id),
    columns: { sub: true },
  });
  expect(updated!.sub).toBe("oidc-sub-admin");
});
