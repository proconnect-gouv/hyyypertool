import { island } from "#src/lib/island";
import { date_to_dom_string } from "#src/time";
import { input } from "#src/ui/form";
import { values_of, without } from "../../../routes/moderations/parse_q";
import { parsed, update_q } from "./q-signal.client";

export interface SearchDateProps extends Record<string, unknown> {}

export const SearchDate = island(
  import.meta.url,
  function SearchDate({}: SearchDateProps) {
    return (
      <input
        class={input()}
        max={date_to_dom_string(new Date())}
        type="date"
        value={values_of(parsed.value, "date").include[0] ?? ""}
        onInput={(e) => {
          const value = (e.currentTarget as HTMLInputElement).value;
          update_q(
            (terms) => [
              ...without(terms, { key: "date", negated: false }),
              ...(value
                ? [
                    {
                      key: "date",
                      kind: "qualifier",
                      negated: false,
                      value,
                    } as const,
                  ]
                : []),
            ],
            true,
          );
        }}
      />
    );
  },
);
