import { MainLayout } from "#src/layouts";
//

import { get_banatic_url } from "#src/lib/organizations/usecase";
import type { AppContext } from "#src/middleware/context";
import {
  count_siren_siblings,
  get_domain_count,
  get_organization_members_count,
} from "#src/queries/organizations";
import { EntitySchema } from "#src/schema";
import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { jsxRenderer } from "hono/jsx-renderer";
import { z } from "zod";
import organization_domains_router from "./domains";
import { id_list } from "./domains/context";
import { get_organization_by_id } from "./get_organization_by_id.query";
import organization_members_router from "./members";
import OrganizationPage from "./page";

//

const OrganizationQuery_Schema = z.object({
  siren_domain: z.string().trim().min(1).optional(),
  siren_unchecked: id_list.optional(),
  status: z.enum(["created"]).optional(),
});

export default new Hono<AppContext>()
  .use("/", jsxRenderer(MainLayout))
  .get(
    "/",
    zValidator("param", EntitySchema),
    zValidator("query", OrganizationQuery_Schema),
    async function GET({
      render,
      req,
      set,
      env: config,
      var: { fetch, identite_pg },
    }) {
      const { id } = req.valid("param");
      const { siren_domain, siren_unchecked, status } = req.valid("query");

      const organization = await get_organization_by_id(identite_pg, id);

      const siren = organization.siret.substring(0, 9);

      const { url: banaticUrl } = await get_banatic_url(
        {
          banatic_base_url: config.BANATIC_BASE_URL,
          fetch,
          http_timout: config.HTTP_CLIENT_TIMEOUT,
        },
        siren,
      );
      const domains_count = await get_domain_count(identite_pg, id);
      const members_count = await get_organization_members_count(
        identite_pg,
        id,
      );
      const siren_siblings_count = await count_siren_siblings(
        identite_pg,
        organization.siret,
      );

      set(
        "page_title",
        `Organisation ${organization.cached_libelle} (${organization.siret})`,
      );
      return render(
        <OrganizationPage
          banaticUrl={banaticUrl}
          organization={organization}
          domains_count={domains_count}
          members_count={members_count}
          siren_domain={siren_domain}
          siren_siblings_count={siren_siblings_count}
          siren_unchecked={siren_unchecked}
          status={status}
        />,
      );
    },
  )
  //
  .route("/members", organization_members_router)
  .route("/domains", organization_domains_router);
