//

import { set_userinfo } from "#src/middleware/auth";
import { set_config } from "#src/middleware/config";
import { set_nonce } from "#src/middleware/nonce";
import { list_hyyyperdays } from "#src/ui/hyyyperdays";
import { expect, test } from "bun:test";
import { Hono } from "hono";
import app from "./index";

//

test("GET / shows today's HyyyperDay when hyyyperdate is impossible", async () => {
  const response = await new Hono()
    .use(set_config({ PUBLIC_ASSETS_PATH: "/assets/v/public/built" }))
    .use(set_nonce("nonce"))
    .route("/", app)
    .request("/?hyyyperdate=2026-02-31");

  expect({
    has_hyyyperday: /data-hyyyperday="/.test(await response.text()),
    status: response.status,
  }).toEqual({ has_hyyyperday: true, status: 200 });
});

test("GET / greets Hyyypertool whatever the HyyyperDay", async () => {
  const welcome = new Hono()
    .use(set_config({ PUBLIC_ASSETS_PATH: "/assets/v/public/built" }))
    .use(set_nonce("nonce"))
    .route("/", app);

  for (const entry of await list_hyyyperdays()) {
    const response = await welcome.request(
      `/?hyyyperdate=${entry.replaceAll("/", "-")}`,
    );
    const html = await response.text();

    expect({
      entry,
      greets: html.includes(">Bonjour Hyyypertool !</h1>"),
      hyyyperday: html.includes(`data-hyyyperday="${entry}"`),
    }).toEqual({ entry, greets: true, hyyyperday: true });
  }
});

test("GET / logs in back to the asked page", async () => {
  const anonymous = await new Hono()
    .use(set_config({ PUBLIC_ASSETS_PATH: "/assets/v/public/built" }))
    .use(set_nonce("nonce"))
    .route("/", app)
    .request("/?redirect_to=%2Fu%2Fjean.bon%40yopmail.com");
  const logged_in = await new Hono()
    .use(set_userinfo({ email: "jean.bon@yopmail.com", sub: "jean.bon" }))
    .route("/", app)
    .request("/?redirect_to=%2Fu%2Fjean.bon%40yopmail.com");

  expect({
    anonymous: (await anonymous.text()).includes(
      `<input name="redirect_to" type="hidden" value="/u/jean.bon@yopmail.com"/>`,
    ),
    logged_in: logged_in.headers.get("location"),
  }).toEqual({ anonymous: true, logged_in: "/u/jean.bon@yopmail.com" });
});
