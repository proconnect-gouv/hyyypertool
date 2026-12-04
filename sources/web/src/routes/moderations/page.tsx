//

import { hx_include } from "#src/htmx";
import {
  moderation_type_to_emoji,
  moderation_type_to_title,
} from "#src/lib/moderations";
import type { Pagination } from "#src/schema";
import { date_to_string } from "#src/time";
import { badge } from "#src/ui";
import { button } from "#src/ui/button";
import { fieldset, input_group, label, tags_group } from "#src/ui/form";
import { Foot } from "#src/ui/hx_table";
import { Svg } from "#src/ui/icons/components";
import {
  FreeEmailCheckboxIsland,
  HideTypeCheckboxIsland,
  ProcessedCheckboxIsland,
  PublicOrganizationsCheckboxIsland,
  SearchBarIsland,
  SearchDateIsland,
  SearchEmailIsland,
  SearchModeratedByIsland,
  SearchSiretIsland,
  SortHeaderIsland,
} from "#src/ui/moderations/Filter";
import { row, table } from "#src/ui/table";
import { urls } from "#src/urls";
import {
  ModerationStatusSchema,
  ModerationTypeSchema,
} from "@~/identite-proconnect/types";
import { createContext, useContext } from "hono/jsx";
import { match } from "ts-pattern";
import { MODERATION_TABLE_ID, MODERATION_TABLE_PAGE_ID } from "./context";
import type { get_moderations_list } from "./get_moderations_list.query";
import { serialize_q, values_of, type Term } from "./parse_q";

//

type QueryResult = Awaited<ReturnType<typeof get_moderations_list>>;
type Moderation = QueryResult["moderations"][number];

// Base HTMX props shared by poll (main) and user actions (form).
// Only the form gets hx-replace-url — the poll must NOT update the URL
// because it can race with user actions and clobber the URL with a stale q.
const hx_moderations_base_props = {
  ...urls.moderations.$hx_get(),
  "hx-include": hx_include([MODERATION_TABLE_PAGE_ID, "q"]),
  "hx-select": `#${MODERATION_TABLE_ID} > table`,
  "hx-target": `#${MODERATION_TABLE_ID}`,
};
const Moderations_Context = createContext({
  moderators_list: [] as string[],
  search_sort: "",
  sp_names_list: [] as string[],
  query_result: {} as QueryResult,
  pagination: {} as Pagination,
});

export function ModerationsPage({
  moderators_list,
  pagination,
  poll_interval,
  search,
  sp_names_list,
  query_result,
  nonce,
}: {
  moderators_list: string[];
  pagination: Pagination;
  poll_interval: number;
  search: Term[];
  sp_names_list: string[];
  query_result: QueryResult;
  nonce?: string;
}) {
  return (
    <Moderations_Context.Provider
      value={{
        moderators_list,
        search_sort: values_of(search, "sort").include.at(-1) ?? "",
        sp_names_list,
        pagination,
        query_result,
      }}
    >
      <Main search={search} nonce={nonce} poll_interval={poll_interval} />
    </Moderations_Context.Provider>
  );
}

//

function Main({
  search,
  nonce,
  poll_interval,
}: {
  search: Term[];
  nonce?: string;
  poll_interval: number;
}) {
  return (
    <main class="container mx-auto my-12 px-4">
      <h1>Liste des moderations</h1>
      <Filter search={search} nonce={nonce} poll_interval={poll_interval} />
      <Table />
    </main>
  );
}

function Filter({
  search,
  nonce,
  poll_interval,
}: {
  search: Term[];
  nonce?: string;
  poll_interval: number;
}) {
  const { moderators_list, sp_names_list } = useContext(Moderations_Context);
  return (
    <form
      {...hx_moderations_base_props}
      hx-replace-url="true"
      hx-sync="this:abort"
      hx-trigger={[
        "change from:#q",
        `every ${poll_interval}s [document.visibilityState === 'visible'] throttle:1s`,
        `visibilitychange[document.visibilityState === 'visible'] from:document throttle:1s`,
        `popstate from:window throttle:1s`,
      ].join(", ")}
    >
      <div class="flex flex-wrap items-center justify-between gap-2">
        <ul class={tags_group()}>
          <li>
            <ProcessedCheckboxIsland nonce={nonce} />
          </li>
          <li>
            <PublicOrganizationsCheckboxIsland nonce={nonce} />
          </li>
          <li>
            <FreeEmailCheckboxIsland nonce={nonce} />
          </li>
          <li>
            <HideTypeCheckboxIsland
              nonce={nonce}
              label={`${moderation_type_to_emoji("non_verified_domain")}${moderation_type_to_title("non_verified_domain")}`}
              qualifier="non_verified_domain"
            />
          </li>
          <li>
            <HideTypeCheckboxIsland
              nonce={nonce}
              label={`${moderation_type_to_emoji("organization_join_block")}${moderation_type_to_title("organization_join_block")}`}
              qualifier="organization_join_block"
            />
          </li>
        </ul>
        <a
          class={button({ size: "sm", type: "tertiary-no-outline" })}
          href={urls.moderations.$url().pathname}
        >
          Réinitialiser la recherche, les filtres et les tris
        </a>
      </div>

      <details
        open={search.some(
          (term) =>
            term.kind === "text" ||
            ["by", "date", "email", "service", "siret"].includes(term.key),
        )}
      >
        <summary class="my-2 w-fit cursor-pointer">Plus de filtres</summary>
        <SearchBarIsland
          nonce={nonce}
          initial_q={serialize_q(search)}
          moderators_list={moderators_list}
          sp_names_list={sp_names_list}
        />
        <div class="mt-4 mb-6 grid grid-cols-2 gap-6">
          <div class={input_group()}>
            <label class={label()} for="filter-email">
              Email
            </label>
            <SearchEmailIsland
              nonce={nonce}
              placeholder="Recherche par Email"
            />
          </div>
          <div class={input_group()}>
            <label class={label()} for="filter-siret">
              Siret
            </label>
            <SearchSiretIsland
              nonce={nonce}
              placeholder="Recherche par SIRET"
            />
          </div>
          <div class={input_group()}>
            <label class={label()} for="filter-moderated-by">
              Filtrer par jours
            </label>
            <SearchDateIsland nonce={nonce} />
          </div>
          <div class={input_group()}>
            <label class={label()} for="filter-moderated-by">
              Filtrer par modérateur
            </label>
            <SearchModeratedByIsland
              nonce={nonce}
              moderators_list={moderators_list}
            />
          </div>
        </div>
      </details>
    </form>
  );
}

function aria_sort(
  name: string,
  search_sort: string,
): "ascending" | "descending" | undefined {
  if (search_sort === `${name}-asc`) return "ascending";
  if (search_sort === `${name}-desc`) return "descending";
  return undefined;
}

async function Table() {
  const { search_sort, pagination, query_result } =
    useContext(Moderations_Context);
  const { count, moderations } = query_result;
  return (
    <div id={MODERATION_TABLE_ID}>
      <table class={table()}>
        <thead>
          <tr>
            <th>
              <SortHeaderIsland
                name="status"
                aria-sort={aria_sort("status", search_sort)}
              >
                Statut
              </SortHeaderIsland>
            </th>
            <th>
              <SortHeaderIsland
                name="created"
                aria-sort={aria_sort("created", search_sort)}
              >
                Date de création
              </SortHeaderIsland>
            </th>
            <th>
              <SortHeaderIsland
                name="updated"
                aria-sort={aria_sort("updated", search_sort)}
              >
                Traité le
              </SortHeaderIsland>
            </th>
            <th>
              <SortHeaderIsland
                name="family-name"
                aria-sort={aria_sort("family-name", search_sort)}
              >
                Nom
              </SortHeaderIsland>
            </th>
            <th>
              <SortHeaderIsland
                name="given-name"
                aria-sort={aria_sort("given-name", search_sort)}
              >
                Prénom
              </SortHeaderIsland>
            </th>
            <th>
              <SortHeaderIsland
                name="email"
                aria-sort={aria_sort("email", search_sort)}
              >
                Email
              </SortHeaderIsland>
            </th>
            <th>
              <SortHeaderIsland
                name="organization"
                aria-sort={aria_sort("organization", search_sort)}
              >
                Organisation cible
              </SortHeaderIsland>
            </th>
            <th>
              <SortHeaderIsland
                name="service"
                aria-sort={aria_sort("service", search_sort)}
              >
                Service
              </SortHeaderIsland>
            </th>
            <th>
              <SortHeaderIsland
                name="id"
                aria-sort={aria_sort("id", search_sort)}
              >
                ID
              </SortHeaderIsland>
            </th>
          </tr>
        </thead>
        <tbody>
          {moderations.map((moderation) => (
            <Row key={`${moderation.id}`} moderation={moderation} />
          ))}
        </tbody>
        <Foot
          colspan={9}
          count={count}
          hx_query_props={{
            ...hx_moderations_base_props,
            "hx-replace-url": true,
          }}
          id={MODERATION_TABLE_PAGE_ID}
          name="page"
          pagination={pagination}
        />
      </table>
    </div>
  );
}

function Row({ key, moderation }: { key?: string; moderation: Moderation }) {
  const { user, organization } = moderation;
  const href = urls.moderations[":id"].$url({
    param: { id: moderation.id },
  }).pathname;

  return (
    <tr
      key={key}
      class={row({
        is_clickable: true,
        class:
          "relative text-[hsl(var(--row-hue),75%,33%)] focus-within:outline-2 focus-within:outline-blue-500 dark:text-[hsl(var(--row-hue),70%,65%)]",
      })}
      style={text_color(new Date(moderation.created_at))}
    >
      <td title={moderation.type}>
        <StatusCell
          moderation_status={moderation.status}
          moderation_type={moderation.type}
        />
      </td>
      <td>{date_to_string(new Date(moderation.created_at))}</td>
      <td>
        {moderation.moderated_at
          ? date_to_string(new Date(moderation.moderated_at))
          : "—"}
      </td>
      <td
        class="max-w-32 overflow-hidden text-ellipsis"
        title={user.family_name ?? ""}
      >
        {user.family_name}
      </td>
      <td class="warp-break-word">{user.given_name}</td>
      <td class="max-w-48 overflow-hidden text-ellipsis" title={user.email}>
        {user.email}
      </td>
      <td class="warp-break-word">{organization.siret}</td>
      <td class="warp-break-word">{moderation.sp_name}</td>
      <td>
        <a
          class="after:absolute after:inset-0 after:content-[''] focus:outline-none"
          href={href}
          aria-label={`Modération ${moderation_type_to_title(moderation.type).toLowerCase()} de ${user.given_name} ${user.family_name} pour ${organization.siret}`}
        >
          {moderation.id}
        </a>
      </td>
    </tr>
  );
}

function StatusCell({
  moderation_status,
  moderation_type,
}: {
  moderation_status: string;
  moderation_type: string;
}) {
  const { data: type } = ModerationTypeSchema.safeParse(moderation_type);
  const { data: status } = ModerationStatusSchema.safeParse(moderation_status);
  if (type === undefined || status === undefined || status === "unknown")
    return (
      <span class="wrap-break-word">
        {moderation_type_to_emoji(moderation_type)}
        {moderation_type_to_title(moderation_type)}
      </span>
    );

  return match({ status })
    .with({ status: "accepted" }, () => (
      <span class={badge({ icon: "left", intent: "success" })}>
        <Svg name="check" />
        Accepté
      </span>
    ))
    .with({ status: "pending" }, () => (
      <span class={badge()}>
        {moderation_type_to_emoji(type)}
        {moderation_type_to_title(type)}
      </span>
    ))
    .with({ status: "rejected" }, () => (
      <span class={badge({ icon: "left", intent: "error" })}>
        <Svg name="error" />
        Rejeté
      </span>
    ))
    .with({ status: "reopened" }, () => (
      <span class={badge({ icon: "left", intent: "warning" })}>
        <Svg name="warning" />
        Ré-ouvert
      </span>
    ))
    .exhaustive();
}

// \from https://youmightnotneed.com/date-fns#getDayOfYear
// Might want to use https://date-fns.org/v3.3.1/docs/getDayOfYear
const DAY_IN_MS = 1000 * 60 * 60 * 24;
const getDayOfYear = (date: Date) =>
  (Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) -
    Date.UTC(date.getFullYear(), 0, 0)) /
  DAY_IN_MS;

function text_color(date: Date) {
  const diff = getDayOfYear(new Date()) - getDayOfYear(date);
  const hue = Math.floor(diff * 111).toString(10);
  return `--row-hue: ${hue};`;
}
