/* @jsxImportSource preact */

import { tag } from "#src/ui/tag";
import {
  type Qualifier,
  values_of,
  without,
} from "../../../routes/moderations/parse_q";
import { parsed, update_q } from "./q-signal.client";

const hidden_free_email: Qualifier = {
  key: "domain",
  kind: "qualifier",
  negated: true,
  value: "free",
};

export interface FreeEmailCheckboxProps extends Record<string, unknown> {}

export function FreeEmailCheckbox({}: FreeEmailCheckboxProps) {
  const is_checked = values_of(parsed.value, "domain").exclude.includes("free");

  return (
    <label class={tag({ class: "m-1" })}>
      <input
        checked={is_checked}
        hidden
        type="checkbox"
        onChange={(e) => {
          const checked = e.currentTarget.checked;
          update_q((terms) => {
            const rest = without(terms, { key: "domain", value: "free" });
            return checked ? [...rest, hidden_free_email] : rest;
          }, true);
        }}
      />
      {is_checked ? "Voir les emails gratuits" : "Cacher les emails gratuits"}
    </label>
  );
}
