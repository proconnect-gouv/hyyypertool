//

import { hx_trigger_from_body } from "#src/htmx";
import type { GetModerationHeaderOutput } from "#src/lib/moderations";
import {
  MODERATION_EVENTS,
  moderation_type_to_emoji,
} from "#src/lib/moderations";
import { badge } from "#src/ui/badge";
import { button } from "#src/ui/button";
import { callout } from "#src/ui/callout";
import { icon } from "#src/ui/icons";
import { notice } from "#src/ui/notice";
import { LocalTime } from "#src/ui/time";
import { urls } from "#src/urls";
import { ModerationStatusSchema } from "@~/identite-proconnect/types";
import { raw } from "hono/html";
import { createContext, useContext } from "hono/jsx";
import { tv } from "tailwind-variants";
import { match } from "ts-pattern";
import { MessageInfo } from "../MessageInfo";

//

const comment_item = tv({
  base: "",
  variants: {
    is_latest: {
      true: "opacity-100",
      false: "opacity-50",
    },
  },
});

//

interface Values {
  moderation: GetModerationHeaderOutput;
  is_editor: boolean;
}
const context = createContext<Values>({} as any);

//

export async function Header() {
  const { moderation } = useContext(context);
  const hx_get_duplicate_warning = urls.moderations[
    ":id"
  ].duplicate_warning.$hx_get({
    param: {
      id: moderation.id,
    },
    query: {
      organization_id: String(moderation.organization.id),
      user_id: String(moderation.user.id),
    },
  });

  return (
    <header id={Header.id(moderation.id)}>
      <div class="float-right text-xs">
        Créé le <LocalTime date={moderation.created_at} />
      </div>
      <section class="flex items-center space-x-5">
        <h1 className="text-2xl font-bold">
          {moderation_type_to_emoji(moderation.type)}{" "}
          {moderation.user.given_name} {moderation.user.family_name}
        </h1>
        <div>
          <State_Badge />
        </div>
      </section>

      <ModerationCallout />

      <Info />

      <hr class="border-none py-3" />

      <Comments />

      <hr class="border-none py-3" />

      <div
        {...hx_get_duplicate_warning}
        hx-morph-skip-children
        hx-trigger={[
          "load",
          ...hx_trigger_from_body([MODERATION_EVENTS.enum.MODERATION_UPDATED]),
        ].join(", ")}
      >
        Demande multiples ?
      </div>
    </header>
  );
}
Header.Provier = context.Provider;
Header.id = (moderation_id: number) => `moderation-header-${moderation_id}`;

function State_Badge() {
  const { moderation } = useContext(context);
  const is_treated = moderation.moderated_at !== null;
  const { data: status } = ModerationStatusSchema.safeParse(moderation.status);
  if (status === undefined || status === "unknown")
    return is_treated ? (
      <p class={badge({ icon: "left", intent: "success" })}>
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          width="1em"
          height="1em"
          aria-hidden="true"
        >
          <path class={icon({ name: "check" })} />
        </svg>
        Traité
      </p>
    ) : (
      <p class={badge({ intent: "new" })}>A traiter</p>
    );

  return match(status)
    .with("accepted", () => (
      <p class={badge({ icon: "left", intent: "success" })}>
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          width="1em"
          height="1em"
          aria-hidden="true"
        >
          <path class={icon({ name: "check" })} />
        </svg>
        Accepté
      </p>
    ))
    .with("pending", () => <p class={badge({ intent: "new" })}>A traiter</p>)
    .with("rejected", () => (
      <p class={badge({ icon: "left", intent: "error" })}>
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          width="1em"
          height="1em"
          aria-hidden="true"
        >
          <path class={icon({ name: "error" })} />
        </svg>
        Rejeté
      </p>
    ))
    .with("reopened", () => (
      <p class={badge({ icon: "left", intent: "warning" })}>
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          width="1em"
          height="1em"
          aria-hidden="true"
        >
          <path class={icon({ name: "warning" })} />
        </svg>
        Réouvert
      </p>
    ))
    .exhaustive();
}

function Info() {
  const { moderation } = useContext(context);
  const { base, container, body, title } = notice({ type: "info" });
  return (
    <div class={base()}>
      <div class={container()}>
        <div class={body()}>
          <div class={title()}>
            <MessageInfo moderation={moderation} />
          </div>
        </div>
      </div>
    </div>
  );
}

async function ModerationCallout() {
  const { moderation, is_editor } = useContext(context);
  if (!moderation.moderated_at) return raw``;

  const { base, text, title } = callout({
    intent: match(moderation.status)
      .with("accepted", () => "success" as const)
      .with("rejected", () => "warning" as const)
      .otherwise(() => "success" as const),
  });
  const hx_patch_moderation_reprocess = urls.moderations[
    ":id"
  ].reprocess.$hx_patch({
    param: { id: moderation.id },
  });

  const state = match(moderation.status)
    .with("accepted", () => "acceptée")
    .with("rejected", () => "rejetée")
    .otherwise(() => "traitée");

  return (
    <div class={base()}>
      <h3 class={text()}>Modération {state}</h3>
      <p class={title()}>
        Cette modération a été marqué comme traitée le{" "}
        <b>
          <LocalTime date={moderation.moderated_at} />
        </b>
        {moderation.moderated_by ? (
          <>
            {" "}
            par <b>{moderation.moderated_by}</b>
          </>
        ) : null}
        .
      </p>
      <LastComment />
      {is_editor ? (
        <button
          class={button({ size: "sm", type: "tertiary" })}
          {...hx_patch_moderation_reprocess}
          hx-swap="none"
        >
          Retraiter
        </button>
      ) : null}
    </div>
  );
}

function LastComment() {
  const { comment } = useContext(context).moderation;
  if (!comment) {
    return null;
  }
  const parsed_comment = parse_comment(comment);
  const last_comment = parsed_comment.at(-1);
  return <p>{last_comment?.value}</p>;
}

function Comments() {
  const { comment } = useContext(context).moderation;
  const parsed_comment = parse_comment(comment);
  if (parsed_comment.length === 0) {
    return <em>Aucun commentaire</em>;
  }
  const last_index = parsed_comment.length - 1;
  return (
    <details>
      <summary>Commentaires</summary>

      <ul class="ml-4">
        {parsed_comment.map(({ created_at, created_by, value }, index) => (
          <li
            key={created_at}
            class={comment_item({ is_latest: index === last_index })}
          >
            <b>{created_by}</b>{" "}
            <small>
              <LocalTime date={created_at} />
            </small>
            <br /> {value}
          </li>
        ))}
      </ul>
    </details>
  );
}

function parse_comment(comment: string | null) {
  if (!comment) return [];
  return comment.split("\n").map((line) => {
    const [when_and_by, ...value] = line.split(" | ");
    const [created_at, created_by] = (when_and_by ?? "").split(" ");
    return {
      created_at: new Date(Number(created_at)),
      created_by,
      value: value.join(" | "),
    };
  });
}
