//

import { hx_trigger_from_body } from "#src/htmx";
import { MODERATION_EVENTS } from "#src/lib/moderations";
import type { GetModerationWithDetailsDto } from "#src/queries/moderations";
import { Loader } from "#src/ui/loader";
import { urls } from "#src/urls";

//

export async function ModerationExchanges({
  moderation,
}: {
  moderation: GetModerationWithDetailsDto;
}) {
  const $describedby = "moderation_exchanges";

  const hx_query_moderation_emails = urls.moderations[":id"].email.$hx_get({
    param: { id: moderation.id },
    query: { describedby: $describedby },
  });

  return (
    <section id="exchange_moderation" class="[--exchange-summary-h:5.5rem]">
      <details id="exchange_details">
        <summary class="bg-surface sticky top-0 z-40 h-(--exchange-summary-h) py-2">
          <h2 class="inline-block" id={$describedby}>
            📥️ Échanges entre {moderation.user.given_name} et nous :{" "}
          </h2>
        </summary>

        <div
          {...hx_query_moderation_emails}
          hx-morph-skip-children
          hx-trigger={[
            "load",
            hx_trigger_from_body([
              MODERATION_EVENTS.enum.MODERATION_EMAIL_UPDATED,
            ]),
          ].join(", ")}
        >
          <div class="my-24 flex flex-col items-center justify-center">
            Chargement des échanges avec {moderation.user.given_name}
            <br />
            <Loader />
          </div>
        </div>
      </details>
    </section>
  );
}
