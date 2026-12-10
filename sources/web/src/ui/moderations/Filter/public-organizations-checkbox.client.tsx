import { island } from "#src/lib/island";
import { VisibilityTag } from "./visibility-tag";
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

export const PublicOrganizationsCheckbox = island(
  import.meta.url,
  function PublicOrganizationsCheckbox({}: PublicOrganizationsCheckboxProps) {
    const visible = !values_of(parsed.value, "org").include.includes("public");

    return (
      <VisibilityTag
        label="organisations privées"
        on_change={(visible) =>
          update_q((terms) => {
            const rest = without(terms, public_organizations);
            return visible ? rest : [...rest, public_organizations];
          }, true)
        }
        visible={visible}
      />
    );
  },
);
