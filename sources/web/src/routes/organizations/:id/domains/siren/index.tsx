//

import type { AppContext } from "#src/middleware/context";
import { EntitySchema } from "#src/schema";
import { badge } from "#src/ui/badge";
import { formattedPlural } from "#src/ui/plurial";
import { table } from "#src/ui/table";
import { zValidator } from "@hono/zod-validator";
import { EmailDomainVerificationEnum } from "@~/identite-proconnect/types";
import { Hono } from "hono";
import { jsxRenderer } from "hono/jsx-renderer";
import { siren_query } from "../context";
import { get_siren_siblings } from "./get_siren_siblings.query";

//

function promoted_members_intent(count: number) {
  if (count === 0) return "success";
  if (count <= 10) return "warning";
  return "error";
}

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
      <table class={table()}>
        <caption>
          Organisations du SIREN {siren} : {domain}
        </caption>
        <thead>
          <tr>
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
                  {is_settled &&
                  verification_type ===
                    EmailDomainVerificationEnum.enum.verified
                    ? "déjà vérifié"
                    : (verification_type ?? "absent")}
                </td>
                <td>
                  <span
                    aria-label={`${promoted_members_count} ${formattedPlural(promoted_members_count, { one: "membre promu", other: "membres promus" })}`}
                    class={badge({
                      intent: promoted_members_intent(promoted_members_count),
                    })}
                  >
                    {promoted_members_count}
                  </span>
                </td>
              </tr>
            ),
          )}
        </tbody>
      </table>,
    );
  },
);
