//

import { set_identite_pg } from "#src/middleware/identite-pg";
import { create_adora_pony_user } from "@~/identite-proconnect/database/seed/unicorn";
import {
  empty_database,
  migrate,
  pg,
} from "@~/identite-proconnect/database/testing";
import { beforeAll, beforeEach, expect, test } from "bun:test";
import { Hono } from "hono";
import app from "./index";

//

beforeAll(migrate);
beforeEach(empty_database);

//

test("a moderator opening /u/:email lands on the user, or on the search for an unknown email", async () => {
  const user_id = await create_adora_pony_user(pg);
  const quick_access = new Hono().use(set_identite_pg(pg)).route("/", app);

  const known = await quick_access.request("/adora.pony@unicorn.xyz");
  const unknown = await quick_access.request("/nobody@notfound.world");

  expect({
    known: { location: known.headers.get("location"), status: known.status },
    unknown: {
      location: unknown.headers.get("location"),
      status: unknown.status,
    },
  }).toEqual({
    known: { location: `/users/${user_id}`, status: 302 },
    unknown: { location: "/users?q=nobody%40notfound.world", status: 302 },
  });
});
