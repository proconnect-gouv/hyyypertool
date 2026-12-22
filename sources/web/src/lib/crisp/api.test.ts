//

import { expect, test } from "bun:test";
import { crisp_api } from "./api";

//

const message = {
  content: "Bonjour",
  fingerprint: 1,
  session_id: "session",
  timestamp: 1_700_000_000_000,
  type: "text",
  website_id: "test",
};
const messages = [
  {
    ...message,
    from: "operator",
    user: { nickname: "Maude", user_id: "maude" },
  },
  { ...message, from: "user", user: { nickname: "Jean", user_id: "maude" } },
];
const operators = [
  {
    details: {
      email: "moderateur@beta.gouv.fr",
      first_name: "Maude",
      last_name: "Rateur",
      user_id: "maude",
    },
    type: "operator",
  },
];

function crisp_with(operators_response: Response) {
  const server = Bun.serve({
    fetch: ({ url }) =>
      url.endsWith("/operators/list")
        ? operators_response
        : Response.json({ data: messages }),
    port: 0,
  });
  const crisp = crisp_api({
    base_url: server.url.origin,
    identifier: "",
    key: "",
    plugin_urn: "urn:test",
    user_nickname: "",
    website_id: "test",
  });
  return { crisp, [Symbol.dispose]: () => server.stop(true) };
}

test("get_messages signs operator messages with the last name initial", async () => {
  using server = crisp_with(Response.json({ data: operators }));

  const result = await server.crisp.get_messages({ session_id: "session" });

  expect(result.map(({ user }) => user.nickname)).toEqual(["Maude R.", "Jean"]);
});

test("get_messages keeps the nicknames when operators are unavailable", async () => {
  using server = crisp_with(new Response(null, { status: 500 }));

  const result = await server.crisp.get_messages({ session_id: "session" });

  expect(result.map(({ user }) => user.nickname)).toEqual(["Maude", "Jean"]);
});
