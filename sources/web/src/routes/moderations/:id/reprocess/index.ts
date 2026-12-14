//

import type { HtmxHeader } from "#src/htmx";
import type { IdentiteRuntime } from "#src/lib/activities";
import { MODERATION_EVENTS, append_comment } from "#src/lib/moderations";
import { ORGANISATION_EVENTS } from "#src/lib/organizations/event";
import type { AppContext } from "#src/middleware/context";
import {
  get_moderation_by_id,
  update_moderation_by_id,
} from "#src/queries/moderations";
import { EntitySchema } from "#src/schema";
import { zValidator } from "@hono/zod-validator";
import type { IdentiteProconnectPgDatabase } from "@~/identite-proconnect/database";
import { ModerationStatusSchema } from "@~/identite-proconnect/types";
import { Hono } from "hono";

//

async function mark_as_reprocessed({
  id,
  pg,
  runtime,
  userinfo,
}: {
  id: number;
  pg: IdentiteProconnectPgDatabase;
  runtime: IdentiteRuntime;
  userinfo: { email: string };
}) {
  const moderation = await get_moderation_by_id(pg, {
    columns: { comment: true, organization_id: true, user_id: true },
    id,
  });

  const comment = append_comment(moderation.comment, {
    type: "REPROCESSED",
    created_by: userinfo.email,
  });

  await runtime.removeMembership({
    organization_id: moderation.organization_id,
    user_id: moderation.user_id,
  });

  await update_moderation_by_id(pg, {
    id,
    values: {
      comment,
      moderated_at: null,
      moderated_by: null,
      status: ModerationStatusSchema.enum.reopened,
    },
  });
}

//

export default new Hono<AppContext>().patch(
  "/",
  zValidator("param", EntitySchema),
  async ({ text, req, var: { identite_pg, identite_runtime, userinfo } }) => {
    const { id } = req.valid("param");

    await mark_as_reprocessed({
      id,
      pg: identite_pg,
      runtime: identite_runtime,
      userinfo,
    });

    return text("OK", 200, {
      "HX-Trigger": [
        MODERATION_EVENTS.enum.MODERATION_UPDATED,
        ORGANISATION_EVENTS.enum.MEMBERS_UPDATED,
      ].join(", "),
    } as HtmxHeader);
  },
);
