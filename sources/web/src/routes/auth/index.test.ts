import { hyyyyyypertool_session } from "#src/middleware/session";
import { expect, mock, test } from "bun:test";
import { Hono } from "hono";
import app from "./index.ts";

test("GET /login/callback", async () => {
  mock.module("openid-client", () => {
    return {
      allowInsecureRequests: () => {},
      authorizationCodeGrant: () => ({
        claims: () => {},
      }),
      buildAuthorizationUrl: () => {},
      buildEndSessionUrl: () => {},
      ClientSecretPost: () => {},
      discovery: () => Promise.resolve({}),
      fetchUserInfo: () => {},
      randomNonce: () => {},
      randomState: () => {},
    };
  });

  const res = await new Hono()
    .use(hyyyyyypertool_session)
    .route("/", app)
    .request("/login/callback?code=code&iss=iss&state=state", undefined, {
      AGENTCONNECT_OIDC_ISSUER: "https://agentconnect.example.com",
      COOKIE_ENCRYPTION_KEY: "test-key-32-chars-long-for-test!!",
    });

  expect(res.status).toBe(403);
  expect(await res.text()).toMatchInlineSnapshot(
    `"Vous ne pouvez pas accéder au service sans avoir une double authentification installée. Veuillez installer une application d'authentification et vous connecter à nouveau."`,
  );
});

test("a moderator logging in from a shared link lands on that page once", async () => {
  mock.module("openid-client", () => {
    return {
      allowInsecureRequests: () => {},
      authorizationCodeGrant: () => ({
        claims: () => ({ acr: "eidas2", sub: "jean.bon" }),
      }),
      buildAuthorizationUrl: () => new URL("https://agentconnect.example.com"),
      buildEndSessionUrl: () => {},
      ClientSecretPost: () => {},
      discovery: () => Promise.resolve({}),
      fetchUserInfo: () => ({ email: "jean.bon@yopmail.com", sub: "jean.bon" }),
      randomNonce: () => "nonce",
      randomState: () => "state",
    };
  });
  const auth = new Hono().use(hyyyyyypertool_session).route("/", app);
  const env = {
    AGENTCONNECT_OIDC_ISSUER: "https://agentconnect.example.com",
    COOKIE_ENCRYPTION_KEY: "test-key-32-chars-long-for-test!!",
  };

  const login = await auth.request(
    "/login",
    {
      body: new URLSearchParams({ redirect_to: "/u/jean.bon@yopmail.com" }),
      method: "POST",
    },
    env,
  );
  const callback = await auth.request(
    "/login/callback?code=code&iss=iss&state=state",
    { headers: { cookie: login.headers.getSetCookie().at(-1) ?? "" } },
    env,
  );
  const replay = await auth.request(
    "/login/callback?code=code&iss=iss&state=state",
    { headers: { cookie: callback.headers.getSetCookie().at(-1) ?? "" } },
    env,
  );

  expect({
    callback: callback.headers.get("location"),
    replay: replay.headers.get("location"),
  }).toEqual({ callback: "/u/jean.bon@yopmail.com", replay: "/moderations" });
});
