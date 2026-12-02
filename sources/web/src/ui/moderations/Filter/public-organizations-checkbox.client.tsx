/* @jsxImportSource preact */

import { tag } from "#src/ui/tag";
import { parsed, update_q } from "./q-signal.client";

export interface PublicOrganizationsCheckboxProps extends Record<
  string,
  unknown
> {}

export function PublicOrganizationsCheckbox({}: PublicOrganizationsCheckboxProps) {
  const is_checked = parsed.value.public_organizations;

  return (
    <label class={tag({ class: "m-1" })}>
      <input
        checked={is_checked}
        hidden
        type="checkbox"
        onChange={(e) => {
          update_q((s) => {
            s.public_organizations = e.currentTarget.checked;
          }, true);
        }}
      />
      {is_checked
        ? "Voir les organisations privées"
        : "Cacher les organisations privées"}
    </label>
  );
}
