//

import type { AppContext } from "#src/middleware/context";
import { urls } from "#src/urls";
import { schema } from "@~/identite-proconnect/database";
import { eq } from "drizzle-orm";
import { Hono } from "hono";

//

export default new Hono<AppContext>().get(
  "/:email",
  async function GET({ redirect, req, var: { identite_pg } }) {
    const email = req.param("email");
    const user = await identite_pg.query.users.findFirst({
      columns: { id: true },
      where: eq(schema.users.email, email),
    });

    if (!user) {
      return redirect(
        `${urls.users.$url().pathname}?${new URLSearchParams({ q: email })}`,
      );
    }

    return redirect(
      urls.users[":id"].$url({ param: { id: user.id } }).pathname,
    );
  },
);
