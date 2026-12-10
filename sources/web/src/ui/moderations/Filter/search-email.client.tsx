import { island } from "#src/lib/island";
import { input } from "#src/ui/form";
import { values_of } from "../../../routes/moderations/parse_q";
import { parsed, search_for, update_q } from "./q-signal.client";

export interface SearchEmailProps extends Record<string, unknown> {
  placeholder?: string;
}

export const SearchEmail = island(
  import.meta.url,
  function SearchEmail({
    placeholder = "Recherche par Email",
  }: SearchEmailProps) {
    return (
      <input
        class={input()}
        placeholder={placeholder}
        type="text"
        value={values_of(parsed.value, "email").include[0] ?? ""}
        onInput={(e) => {
          const value = (e.currentTarget as HTMLInputElement).value;
          update_q((terms) => search_for(terms, { key: "email", value }));
        }}
      />
    );
  },
);
