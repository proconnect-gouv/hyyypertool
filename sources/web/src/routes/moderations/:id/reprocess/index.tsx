//

import type { HtmxHeader } from "#src/htmx";
import type { IdentiteRuntime } from "#src/lib/activities";
import { append_comment } from "#src/lib/moderations";
import { ORGANISATION_EVENTS } from "#src/lib/organizations/event";
import type { AppContext } from "#src/middleware/context";
import {
  get_moderation_by_id,
  get_moderation_with_details,
  update_moderation_by_id,
} from "#src/queries/moderations";
import { EntitySchema } from "#src/schema";
import { Actions } from "#src/ui/moderations/Actions";
import { Header } from "#src/ui/moderations/Header";
import { zValidator } from "@hono/zod-validator";
import type { IdentiteProconnectPgDatabase } from "@~/identite-proconnect/database";
import { ModerationStatusSchema } from "@~/identite-proconnect/types";
import { Hono } from "hono";
import { get_response_templates } from "../../../response-templates/get_response_templates.query";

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
  async ({
    html,
    req,
    var: { hyyyper_pg, identite_pg, identite_runtime, userinfo },
  }) => {
    const { id } = req.valid("param");

    await mark_as_reprocessed({
      id,
      pg: identite_pg,
      runtime: identite_runtime,
      userinfo,
    });

    const [moderation, response_templates] = await Promise.all([
      get_moderation_with_details(identite_pg, id),
      get_response_templates(hyyyper_pg, ""),
    ]);

    return html(
      <>
        <hx-partial hx-swap="outerMorph" hx-target={`#${Header.id(id)}`}>
          <Header.Provier value={{ is_editor: true, moderation }}>
            <Header />
          </Header.Provier>
        </hx-partial>
        <hx-partial hx-swap="outerMorph" hx-target={`#${Actions.id(id)}`}>
          <Actions
            moderation={moderation}
            response_templates={response_templates}
          />
        </hx-partial>
      </>,
      200,
      {
        "HX-Trigger": JSON.stringify({
          [ORGANISATION_EVENTS.enum.MEMBERS_UPDATED]: { target: "body" },
        }),
      } as HtmxHeader,
    );
  },
);
