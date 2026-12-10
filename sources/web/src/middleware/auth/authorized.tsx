//

import { is_htmx_request, type HtmxHeader } from "#src/htmx";
import {
  roles,
  schema,
  type HyyyperPgDatabase,
  type Roles,
} from "@~/hyyyperbase";
import { and, eq, isNull } from "drizzle-orm";
import type { Env } from "hono";
import { createMiddleware } from "hono/factory";
import type { HyyyperbasePgContext } from "../hyyyperbase";
import type { SessionContext } from "../session";
import { NotAuthorized } from "./NotAuthorized";
import type { AgentConnectUserInfo } from "./agent_connect_user_info";
import type { UserInfoVariablesContext } from "./set_userinfo";

//

export interface HyyyperUser {
  id: number;
  role: Roles;
  email: string;
}

export interface HyyyperUserContext extends Env {
  Variables: {
    hyyyper_user: HyyyperUser;
  };
}

export interface AuthorizedContext extends Env {
  Variables: {
    hyyyper_user: HyyyperUser;
    userinfo: AgentConnectUserInfo;
  };
}

type AuthorizedMiddlewareContext = AuthorizedContext &
  HyyyperbasePgContext &
  SessionContext &
  UserInfoVariablesContext;

export function authorized() {
  return createMiddleware<AuthorizedMiddlewareContext>(
    async function authorized_middleware(c, next) {
      const userinfo: AgentConnectUserInfo | undefined = c.var.userinfo;

      if (!userinfo) {
        c.var.session.deleteSession();
        if (is_htmx_request(c.req.raw)) {
          return c.text("Unauthorized", 401, {
            "HX-Location": login_page(c.req.header("HX-Current-URL")),
          } as HtmxHeader);
        }
        return c.redirect(
          login_page(c.req.method === "GET" ? c.req.url : undefined),
        );
      }

      const { sub, email } = userinfo;

      let db_user: HyyyperUser | undefined;
      db_user = await find_by_sub_email_pair(c.var.hyyyper_pg, {
        sub,
        email,
      }).catch(() => undefined);

      // 2. Migration path: lookup by email, backfill sub
      if (!db_user) {
        db_user = await find_active_user(c.var.hyyyper_pg, email).catch(
          () => undefined,
        );
        if (db_user) {
          await backfill_sub(c.var.hyyyper_pg, db_user.id, sub);
        }
      }

      if (!db_user) {
        c.status(401);
        return c.render(<NotAuthorized />);
      }

      c.set("hyyyper_user", db_user);

      return next();
    },
  );
}

export function editor_guard() {
  return createMiddleware<HyyyperUserContext>(
    async function editor_guard_middleware(c, next) {
      const { role } = c.var.hyyyper_user;
      if (role !== roles.enum.admin && role !== roles.enum.moderator) {
        if (is_htmx_request(c.req.raw)) {
          return c.text("Forbidden", 403, {
            "HX-Location": "/",
          } as HtmxHeader);
        }
        return c.redirect("/");
      }
      return next();
    },
  );
}

//

function login_page(asked_url: string | undefined) {
  const asked = URL.parse(asked_url ?? "");
  if (!asked) return "/";
  const { pathname, search } = asked;
  return `/?${new URLSearchParams({ redirect_to: `${pathname}${search}` })}`;
}

async function find_by_sub_email_pair(
  db: HyyyperPgDatabase,
  { sub, email }: { sub: string; email: string },
): Promise<HyyyperUser | undefined> {
  const user = await db.query.users.findFirst({
    where: (users, { eq, isNull, and }) =>
      and(
        eq(users.email, email),
        eq(users.sub, sub),
        isNull(users.disabled_at),
      ),
    columns: { id: true, role: true, email: true },
  });
  return user as HyyyperUser | undefined;
}

async function find_active_user(
  db: HyyyperPgDatabase,
  email: string,
): Promise<HyyyperUser | undefined> {
  const user = await db.query.users.findFirst({
    where: (users, { eq, isNull, and }) =>
      and(eq(users.email, email), isNull(users.disabled_at), isNull(users.sub)),
    columns: { id: true, role: true, email: true },
  });
  return user as HyyyperUser | undefined;
}

async function backfill_sub(
  db: HyyyperPgDatabase,
  id: number,
  sub: string,
): Promise<void> {
  await db
    .update(schema.users)
    .set({ sub })
    .where(and(eq(schema.users.id, id), isNull(schema.users.sub)));
}
