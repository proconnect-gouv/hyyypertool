/* @jsxImportSource preact */

import { tag } from "#src/ui/tag";
import {
  type Qualifier,
  values_of,
  without,
} from "../../../routes/moderations/parse_q";
import { parsed, update_q } from "./q-signal.client";

const public_organizations: Qualifier = {
  key: "org",
  kind: "qualifier",
  negated: false,
  value: "public",
};

export interface PublicOrganizationsCheckboxProps extends Record<
  string,
  unknown
> {}

export function PublicOrganizationsCheckbox({}: PublicOrganizationsCheckboxProps) {
  const is_checked = values_of(parsed.value, "org").include.includes("public");

  return (
    <label class={tag({ class: "m-1" })}>
      <input
        checked={is_checked}
        hidden
        type="checkbox"
        onChange={(e) => {
          const checked = e.currentTarget.checked;
          update_q((terms) => {
            const rest = without(terms, public_organizations);
            return checked ? [...rest, public_organizations] : rest;
          }, true);
        }}
      />
      {is_checked
        ? "Voir les organisations privées"
        : "Cacher les organisations privées"}
    </label>
  );
}
