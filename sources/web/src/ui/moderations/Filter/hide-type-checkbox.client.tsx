/* @jsxImportSource preact */

import { tag } from "#src/ui/tag";
import {
  type Qualifier,
  values_of,
  without,
} from "../../../routes/moderations/parse_q";
import { parsed, update_q } from "./q-signal.client";

export interface HideTypeCheckboxProps extends Record<string, unknown> {
  qualifier: "non_verified_domain" | "organization_join_block";
  label_on: string;
  label_off: string;
}

export function HideTypeCheckbox({
  qualifier,
  label_on,
  label_off,
}: HideTypeCheckboxProps) {
  const is_checked = values_of(parsed.value, "type").exclude.includes(
    qualifier,
  );
  const hidden_type: Qualifier = {
    key: "type",
    kind: "qualifier",
    negated: true,
    value: qualifier,
  };

  return (
    <label class={tag({ class: "m-1" })}>
      <input
        checked={is_checked}
        hidden
        type="checkbox"
        onChange={(e) => {
          const checked = e.currentTarget.checked;
          update_q((terms) => {
            const rest = without(terms, hidden_type);
            return checked ? [...rest, hidden_type] : rest;
          }, true);
        }}
      />
      {is_checked ? label_on : label_off}
    </label>
  );
}
