/* @jsxImportSource preact */

import { select } from "#src/ui/form";
import { values_of } from "../../../routes/moderations/parse_q";
import { parsed, search_for, update_q } from "./q-signal.client";

export interface SearchModeratedByProps extends Record<string, unknown> {
  moderators_list: string[];
}

export function SearchModeratedBy({ moderators_list }: SearchModeratedByProps) {
  return (
    <select
      class={select()}
      value={values_of(parsed.value, "by").include[0] ?? ""}
      onChange={(e) => {
        const value = e.currentTarget.value;
        update_q((terms) => search_for(terms, { key: "by", value }), true);
      }}
    >
      <option value="">Tous les modérateurs</option>
      {moderators_list.map((user) => (
        <option key={user} value={user}>
          {user}
        </option>
      ))}
    </select>
  );
}
