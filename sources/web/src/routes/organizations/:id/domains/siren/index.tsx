//

import type { AppContext } from "#src/middleware/context";
import { EntitySchema } from "#src/schema";
import { button } from "#src/ui/button";
import { table } from "#src/ui/table";
import { urls } from "#src/urls";
import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { jsxRenderer } from "hono/jsx-renderer";
import { siren_query } from "../context";
import { get_siren_siblings } from "./get_siren_siblings.query";

//

export default new Hono<AppContext>().get(
  "/",
  jsxRenderer(),
  zValidator("param", EntitySchema),
  zValidator("query", siren_query),
  async function GET({ render, req, var: { identite_pg } }) {
    const { id: organization_id } = req.valid("param");
    const { domain } = req.valid("query");
    const { organizations, siren } = await get_siren_siblings(identite_pg, {
      domain,
      organization_id,
    });

    return render(
      <form
        {...urls.organizations[":id"].domains.$hx_put({
          param: { id: organization_id },
        })}
        class="my-4"
        hx-swap="none"
      >
        <input type="hidden" name="domain" value={domain} />
        <input type="hidden" name="scope" value="siren" />
        <table class={table()}>
          <caption>
            Organisations du SIREN {siren} : où vérifier {domain} ?
          </caption>
          <thead>
            <tr>
              <th>Vérifier</th>
              <th>Organisation</th>
              <th>SIRET</th>
              <th>État</th>
              <th>Domaine {domain}</th>
              <th>Membres promus</th>
            </tr>
          </thead>
          <tbody>
            {organizations.map(
              ({
                cached_etat_administratif,
                cached_libelle,
                id,
                is_origin,
                is_settled,
                promoted_members_count,
                siret,
                verification_type,
              }) => (
                <tr aria-label={`${cached_libelle} (${siret})`} key={`${id}`}>
                  <td>
                    <input
                      aria-label={`Vérifier ${domain} sur ${cached_libelle} (${siret})`}
                      checked={is_origin}
                      disabled={is_origin || is_settled}
                      name="organization_ids[]"
                      type="checkbox"
                      value={`${id}`}
                    />
                  </td>
                  <td>
                    {cached_libelle}
                    {is_origin ? " (cette organisation)" : null}
                  </td>
                  <td>{siret}</td>
                  <td>
                    {cached_etat_administratif === "A"
                      ? "active"
                      : cached_etat_administratif === "F"
                        ? "fermée"
                        : "inconnu"}
                  </td>
                  <td>
                    {verification_type ?? "absent"}
                    {is_settled && !is_origin ? " (conservé)" : null}
                  </td>
                  <td>{promoted_members_count}</td>
                </tr>
              ),
            )}
          </tbody>
        </table>
        <button class={button()} type="submit">
          Vérifier {domain} sur la sélection
        </button>
      </form>,
    );
  },
);
