//

import type { AppContext } from "#src/middleware/context";
import { EntitySchema } from "#src/schema";
import { SirenSelection } from "#src/ui/organizations/domains";
import { zValidator } from "@hono/zod-validator";
import { EmailDomainVerificationEnum } from "@~/identite-proconnect/types";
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
    const { domain, unchecked } = req.valid("query");
    const { cause_activity_id, organizations, siren } =
      await get_siren_siblings(identite_pg, {
        domain,
        organization_id,
      });

    return render(
      <SirenSelection
        cause_activity_id={cause_activity_id}
        domain={domain}
        organizations={organizations.map(
          ({
            cached_etat_administratif,
            cached_libelle,
            id,
            is_closed,
            is_origin,
            is_settled,
            promoted_members_count,
            siret,
            verification_type,
          }) => ({
            eligible: !is_closed && !is_origin && !is_settled,
            id,
            is_origin,
            label: cached_libelle ?? "",
            promoted_members_count,
            siret,
            state:
              cached_etat_administratif === "A"
                ? "active"
                : cached_etat_administratif === "F"
                  ? "fermée"
                  : "inconnu",
            status:
              is_settled &&
              verification_type === EmailDomainVerificationEnum.enum.verified
                ? "déjà vérifié"
                : (verification_type ?? "absent"),
          }),
        )}
        siren={siren}
        unchecked_ids={unchecked}
      />,
    );
  },
);
