import { island } from "#src/lib/island";
import { VisibilityTag } from "./visibility-tag";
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

export const FreeEmailCheckbox = island(
  import.meta.url,
  function FreeEmailCheckbox({}: FreeEmailCheckboxProps) {
    const visible = !values_of(parsed.value, "domain").exclude.includes("free");

    return (
      <VisibilityTag
        label="emails gratuits"
        on_change={(visible) =>
          update_q((terms) => {
            const rest = without(terms, { key: "domain", value: "free" });
            return visible ? rest : [...rest, hidden_free_email];
          }, true)
        }
        visible={visible}
      />
    );
  },
);
