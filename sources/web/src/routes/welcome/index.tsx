//

import { RootLayout, ThemeToggle } from "#src/layouts";
import type { AppContext } from "#src/middleware/context";
import { z_same_origin_path } from "#src/schema";
import { connect, connect_group, CONNECT_LOGO_URL } from "#src/ui/connect";
import { hyyyperdate, load_hyyyperday, paris_date } from "#src/ui/hyyyperdays";
import { visually_hidden } from "#src/ui/visually_hidden";
import { urls } from "#src/urls";
import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { jsxRenderer } from "hono/jsx-renderer";
import { z } from "zod";

//

const query_schema = z.object({
  hyyyperdate: hyyyperdate.optional().catch(undefined),
  redirect_to: z_same_origin_path.optional().catch(undefined),
});

//

export default new Hono<AppContext>().get(
  "/",
  jsxRenderer(RootLayout),
  zValidator("query", query_schema),
  async function GET({ env, redirect, render, req, var: { nonce, userinfo } }) {
    const { hyyyperdate: date = paris_date(new Date()), redirect_to } =
      req.valid("query");

    if (userinfo) {
      return redirect(redirect_to ?? urls.moderations.$url().pathname);
    }

    const { entry, HyyyperDay } = await load_hyyyperday(date);

    return render(
      <>
        <div class="fixed top-4 right-4 z-10">
          <ThemeToggle />
        </div>
        <main class="flex h-full grow flex-col items-center justify-center">
          <h1 class={visually_hidden()}>Bonjour Hyyypertool !</h1>
          <div data-hyyyperday={entry}>
            <HyyyperDay assets_path={env.PUBLIC_ASSETS_PATH} nonce={nonce} />
          </div>

          <div class="animated delay-2s fadeInLeftBig flex flex-col items-center">
            <button class="agentconnect-button"></button>
            <form method="post" action={urls.auth.login.$url().pathname}>
              {redirect_to && (
                <input name="redirect_to" type="hidden" value={redirect_to} />
              )}
              <div class={connect_group()}>
                <button
                  class={connect().base()}
                  style={`--connect-bg:${CONNECT_LOGO_URL}`}
                  type="submit"
                >
                  <span class={connect().login()}>S'identifier avec</span>
                  <span class={connect().brand()}>ProConnect</span>
                </button>
                <p>
                  <a
                    href="https://www.proconnect.gouv.fr/"
                    rel="noopener noreferrer"
                    target="_blank"
                    title="Qu'est-ce que ProConnect ? - nouvelle fenêtre"
                  >
                    Qu'est-ce que ProConnect ?
                  </a>
                </p>
              </div>
            </form>
          </div>
        </main>
      </>,
    );
  },
);
