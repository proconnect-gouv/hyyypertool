//

import { AuthError } from "#src/errors";
import type { AppEnvContext } from "#src/config";
import type {
  AgentConnectUserInfo,
  UserInfoVariablesContext,
} from "#src/middleware/auth";
import type { SessionContext } from "#src/middleware/session";
import { MfaAcrValueSchema, z_same_origin_path } from "#src/schema";
import { urls } from "#src/urls";
import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { HTTPException } from "hono/http-exception";
import {
  authorizationCodeGrant,
  buildAuthorizationUrl,
  buildEndSessionUrl,
  fetchUserInfo,
  randomNonce,
  randomState,
} from "openid-client";
import { z } from "zod";
import { agentconnect, type Oidc_Context } from "./agentconnect";

//

export default new Hono<
  AppEnvContext & Oidc_Context & SessionContext & UserInfoVariablesContext
>()
  .onError((error, c) => {
    try {
      const session = c.get("session");
      session.deleteSession();
    } catch {
      // do not break with missing session
    }

    if (error instanceof HTTPException && error.status === 403) {
      throw error;
    }

    throw new AuthError("AgentConnect OIDC Error", { cause: error });
  })

  //

  .use("*", agentconnect())
  .post(
    "/login",
    zValidator(
      "form",
      z.object({ redirect_to: z_same_origin_path.optional().catch(undefined) }),
    ),
    async function POST(c) {
      const session = c.get("session");
      const { req, redirect, get } = c;
      const { redirect_to } = req.valid("form");

      const config = get("oidc_config");
      const state = randomState();
      const nonce = randomNonce();

      const redirect_uri = get_redirect_uri(req.url, c.env.HOST);

      session.set("state", state);
      session.set("nonce", nonce);
      session.set("redirect_to", redirect_to);

      const redirectUrl = buildAuthorizationUrl(config, {
        claims: JSON.stringify({
          id_token: {
            acr: {
              essential: true,
              values: [
                MfaAcrValueSchema.enum["eidas0-mfa"],
                MfaAcrValueSchema.enum["eidas1-mfa"],
                MfaAcrValueSchema.enum.eidas2,
                MfaAcrValueSchema.enum.eidas3,
                MfaAcrValueSchema.enum[
                  "https://proconnect.gouv.fr/assurance/consistency-checked-2fa"
                ],
                MfaAcrValueSchema.enum[
                  "https://proconnect.gouv.fr/assurance/self-asserted-2fa"
                ],
              ],
            },
          },
        }),
        nonce,
        redirect_uri,
        scope: c.env.AGENTCONNECT_OIDC_SCOPE,
        state,
      });

      return redirect(redirectUrl);
    },
  )
  .get(
    `/login/callback`,
    zValidator(
      "query",
      z.object({
        code: z.string().trim(),
        iss: z.string(),
        state: z.string(),
      }),
    ),
    async function oidc_callback(c) {
      const session = c.get("session");
      const { redirect, req, get } = c;

      const query = req.valid("query");
      const config = get("oidc_config");

      const redirect_uri = new URL(get_redirect_uri(req.url, c.env.HOST));
      redirect_uri.search = new URLSearchParams(query).toString();

      const tokens = await authorizationCodeGrant(config, redirect_uri, {
        expectedNonce: session.get("nonce"),
        expectedState: session.get("state"),
      });

      const claims = tokens.claims();

      const result = MfaAcrValueSchema.safeParse(claims?.["acr"]);

      if (!result.success) {
        throw new HTTPException(403, {
          message:
            "Vous ne pouvez pas accéder au service sans avoir une double authentification installée. Veuillez installer une application d'authentification et vous connecter à nouveau.",
        });
      }

      const userinfo = await fetchUserInfo(
        config,
        tokens.access_token ?? "",
        claims?.sub ?? "",
      );

      session.set("userinfo", userinfo as AgentConnectUserInfo);
      session.set("idtoken", tokens.id_token ?? "");

      const redirect_to = session.get("redirect_to");
      session.forget("redirect_to");

      return redirect(redirect_to ?? urls.moderations.$url().pathname);
    },
  )
  .get("/logout", (c) => {
    const {
      redirect,
      req,
      set,
      var: { oidc_config, session },
    } = c;
    const id_token_hint = session.get("idtoken");
    const logout_state = randomState();

    const post_logout_redirect_uri = get_logout_redirect_uri(
      req.url,
      c.env.HOST,
    );

    const logoutUrl = buildEndSessionUrl(oidc_config, {
      id_token_hint,
      post_logout_redirect_uri,
      state: logout_state,
    });

    session.set("userinfo", undefined);
    session.set("state", logout_state);
    set("userinfo", undefined);

    return redirect(logoutUrl);
  })
  .get(
    "/logout/callback",
    zValidator("query", z.object({ state: z.string() })),
    (c) => {
      const {
        var: { session },
      } = c;
      const { state } = c.req.valid("query");
      const stored = session.get("state");

      if (!stored || stored !== state) {
        throw new HTTPException(403, { message: "Invalid logout state" });
      }

      session.deleteSession();
      return c.redirect("/");
    },
  );

//

function get_redirect_uri(url: string, host?: string) {
  const _url = new URL(url);
  return `${host ? host : _url.origin}${urls.auth.login.callback.$url().pathname}`;
}

function get_logout_redirect_uri(url: string, host?: string) {
  const _url = new URL(url);
  return `${host ? host : _url.origin}${urls.auth.logout.callback.$url().pathname}`;
}
