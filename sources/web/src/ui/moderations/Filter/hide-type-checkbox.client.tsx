import { island } from "#src/lib/island";
import { VisibilityTag } from "./visibility-tag";
import {
  type Qualifier,
  values_of,
  without,
} from "../../../routes/moderations/parse_q";
import { parsed, update_q } from "./q-signal.client";

export interface HideTypeCheckboxProps extends Record<string, unknown> {
  label: string;
  qualifier: "non_verified_domain" | "organization_join_block";
}

export const HideTypeCheckbox = island(
  import.meta.url,
  function HideTypeCheckbox({ label, qualifier }: HideTypeCheckboxProps) {
    const visible = !values_of(parsed.value, "type").exclude.includes(
      qualifier,
    );
    const hidden_type: Qualifier = {
      key: "type",
      kind: "qualifier",
      negated: true,
      value: qualifier,
    };

    return (
      <VisibilityTag
        label={label}
        on_change={(visible) =>
          update_q((terms) => {
            const rest = without(terms, hidden_type);
            return visible ? rest : [...rest, hidden_type];
          }, true)
        }
        visible={visible}
      />
    );
  },
);
