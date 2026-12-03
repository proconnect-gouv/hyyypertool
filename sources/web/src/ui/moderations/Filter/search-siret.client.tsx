/* @jsxImportSource preact */

import { input } from "#src/ui/form";
import { values_of } from "../../../routes/moderations/parse_q";
import { parsed, search_for, update_q } from "./q-signal.client";

export interface SearchSiretProps extends Record<string, unknown> {
  placeholder?: string;
}

export function SearchSiret({
  placeholder = "Recherche par SIRET",
}: SearchSiretProps) {
  return (
    <input
      class={input()}
      placeholder={placeholder}
      type="text"
      value={values_of(parsed.value, "siret").include[0] ?? ""}
      onInput={(e) => {
        const value = e.currentTarget.value;
        update_q((terms) => search_for(terms, { key: "siret", value }));
      }}
    />
  );
}
