import { island } from "#src/lib/island";
import { VisibilityTag } from "./visibility-tag";
import { values_of, without } from "../../../routes/moderations/parse_q";
import { parsed, update_q } from "./q-signal.client";

export interface ProcessedCheckboxProps extends Record<string, unknown> {}

export const ProcessedCheckbox = island(
  import.meta.url,
  function ProcessedCheckbox({}: ProcessedCheckboxProps) {
    const has_search = parsed.value.some(
      (term) =>
        term.kind === "qualifier" &&
        !term.negated &&
        (term.key === "by" || term.key === "email" || term.key === "siret"),
    );
    const visible =
      !values_of(parsed.value, "is").include.includes("pending") || has_search;

    return (
      <VisibilityTag
        label="demandes traitées"
        on_change={(visible) =>
          update_q((terms) => {
            const rest = without(
              terms,
              { key: "is", value: "pending" },
              { key: "is", value: "processed" },
            );
            return visible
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
          }, true)
        }
        visible={visible}
      />
    );
  },
);
