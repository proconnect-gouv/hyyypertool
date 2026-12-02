/* @jsxImportSource preact */

import { tag } from "#src/ui/tag";
import { values_of, without } from "../../../routes/moderations/parse_q";
import { parsed, update_q } from "./q-signal.client";

export interface ProcessedCheckboxProps extends Record<string, unknown> {}

export function ProcessedCheckbox({}: ProcessedCheckboxProps) {
  const has_search = parsed.value.some(
    (term) =>
      term.kind === "qualifier" &&
      !term.negated &&
      (term.key === "by" || term.key === "email" || term.key === "siret"),
  );
  const is_checked =
    !values_of(parsed.value, "is").include.includes("pending") || has_search;

  return (
    <label class={tag({ class: "m-1" })}>
      <input
        checked={is_checked}
        hidden
        type="checkbox"
        onChange={(e) => {
          const checked = e.currentTarget.checked;
          update_q((terms) => {
            // Checked = remove is:pending filter (show all including processed)
            // Unchecked = restore is:pending (only pending)
            const rest = without(
              terms,
              { key: "is", value: "pending" },
              { key: "is", value: "processed" },
            );
            return checked
              ? rest
              : [
                  ...rest,
                  {
                    key: "is",
                    kind: "qualifier",
                    negated: false,
                    value: "pending",
                  },
                ];
          }, true);
        }}
      />
      {is_checked
        ? "Cacher les demandes traitées"
        : "Voir les demandes traitées"}
    </label>
  );
}
