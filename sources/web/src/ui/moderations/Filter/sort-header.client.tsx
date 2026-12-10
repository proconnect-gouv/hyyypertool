import { island } from "#src/lib/island";
import { values_of, without } from "../../../routes/moderations/parse_q";
import { parsed, update_q } from "./q-signal.client";

export interface SortHeaderProps extends Record<string, unknown> {
  name: string;
  children?: string;
  "aria-sort"?: "ascending" | "descending";
}

export const SortHeader = island(
  import.meta.url,
  function SortHeader({
    name,
    children,
    "aria-sort": initial_sort,
  }: SortHeaderProps) {
    const sort_asc = `${name}-asc`;
    const sort_desc = `${name}-desc`;

    const current = values_of(parsed.value, "sort").include.at(-1);
    const is_asc = current
      ? current === sort_asc
      : initial_sort === "ascending";
    const is_desc = current
      ? current === sort_desc
      : initial_sort === "descending";

    function handle_click() {
      update_q(
        (terms) => [
          ...without(terms, { key: "sort" }),
          {
            key: "sort",
            kind: "qualifier",
            negated: false,
            value: is_asc ? sort_desc : sort_asc,
          },
        ],
        true,
      );
    }

    return (
      <button
        type="button"
        aria-sort={is_asc ? "ascending" : is_desc ? "descending" : undefined}
        class="flex cursor-pointer items-center gap-1 font-semibold"
        onClick={handle_click}
      >
        {children}
        {is_asc && <span aria-hidden="true">↑</span>}
        {is_desc && <span aria-hidden="true">↓</span>}
      </button>
    );
  },
);
