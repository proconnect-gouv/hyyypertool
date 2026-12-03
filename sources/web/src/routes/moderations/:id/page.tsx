//

import { hx_trigger_from_body } from "#src/htmx";
import { MODERATION_EVENTS } from "#src/lib/moderations";
import { count_user_memberships } from "#src/lib/users";
import type { GetModerationWithDetailsDto } from "#src/queries/moderations";
import {
  count_siren_organizations,
  type GetOrganizationMemberDto,
} from "#src/queries/organizations";
import { button } from "#src/ui/button";
import { Actions } from "#src/ui/moderations/Actions";

import { Svg } from "#src/ui/icons/components";
import { AutoGoBackIsland } from "#src/ui/moderations/AutoGoBack";
import { DomainsByOrganization } from "#src/ui/moderations/DomainsByOrganization";
import { Header } from "#src/ui/moderations/Header";
import { OrganizationsByUser } from "#src/ui/moderations/OrganizationsByUser";
import { UsersByOrganization } from "#src/ui/moderations/UsersByOrganization";
import {
  About as AboutOrganization,
  Identity as IdentityOrganization,
  Investigation as InvestigationOrganization,
} from "#src/ui/organizations/info";
import { About as About_User } from "#src/ui/users/About";
import { Investigation as Investigation_User } from "#src/ui/users/Investigation";
import { urls } from "#src/urls";
import type { IdentiteProconnectPgDatabase } from "@~/identite-proconnect/database";
import { createContext, useContext } from "hono/jsx";
import type { ResponseTemplateDto } from "../../response-templates/get_response_templates.query";
import { ModerationExchanges } from "./ModerationExchanges";
import type { get_organization_by_id } from "./get_organization_by_id.query";

//

type OrganizationFiche = Awaited<ReturnType<typeof get_organization_by_id>>;
type OrganizationMember = GetOrganizationMemberDto;

type PageData = {
  banaticUrl: string;
  domain: string;
  moderation: GetModerationWithDetailsDto;
  organization_fiche: OrganizationFiche;
  organization_member: OrganizationMember;
  query_domain_count: Promise<number>;
  query_organization_members_count: Promise<number>;
  response_templates: ResponseTemplateDto[];
  identite_pg: IdentiteProconnectPgDatabase;
  is_editor: boolean;
};

const PageContext = createContext<PageData>({} as PageData);

export default async function Moderation_Page(props: PageData) {
  return (
    <PageContext.Provider value={props}>
      <ModerationPageContent />
    </PageContext.Provider>
  );
}

async function ModerationPageContent() {
  const {
    banaticUrl,
    moderation,
    identite_pg,
    organization_fiche,
    query_domain_count,
    query_organization_members_count,
    response_templates,
    is_editor,
  } = useContext(PageContext)!;

  const moderation_id = `moderation-${moderation.id}`;

  return (
    <main class="container mx-auto my-12 px-4">
      <button
        onclick="history.back()"
        class={button({
          icon: "left",
          type: "tertiary",
          size: "sm",
        })}
      >
        <Svg name="arrow-go-back" />
        retour
      </button>

      <AutoGoBackIsland />

      <hr class="border-none py-3" />

      <section
        hx-disinherit="*"
        {...urls.moderations[":id"].$hx_get({
          param: { id: moderation.id },
        })}
        hx-select={`#${moderation_id}`}
        hx-trigger={hx_trigger_from_body([
          MODERATION_EVENTS.enum.MODERATION_UPDATED,
        ])}
        id={moderation_id}
      >
        <Header.Provier value={{ moderation, is_editor }}>
          <Header />
        </Header.Provier>

        <hr class="border-none py-3" />

        <About_User user={moderation.user} organization={organization_fiche} />
        <Investigation_User
          user={moderation.user}
          organization={moderation.organization}
        />

        <hr class="border-none py-3" />

        <h2>
          <a
            class="bg-none"
            target="_blank"
            href={
              urls.organizations[":id"].$url({
                param: {
                  id: organization_fiche.id,
                },
              }).pathname
            }
          >
            🏛 Organisation
          </a>
        </h2>
        <IdentityOrganization
          organization={organization_fiche}
          siren_organizations_count={await count_siren_organizations(
            identite_pg,
            organization_fiche.siret,
          )}
        />
        <AboutOrganization organization={organization_fiche} />

        <InvestigationOrganization
          banaticUrl={banaticUrl}
          organization={moderation.organization}
        />

        <hr class="border-none py-3" />

        <DomainsByOrganization
          organization={moderation.organization}
          query_domain_count={query_domain_count}
        />

        <OrganizationsByUser
          user={moderation.user}
          query_organization_count={(user_id) =>
            count_user_memberships(identite_pg, user_id)
          }
        />

        <UsersByOrganization
          organization={moderation.organization}
          query_members_count={query_organization_members_count}
        />

        <hr class="border-none py-3" />

        <Actions
          moderation={moderation}
          response_templates={response_templates}
          is_editor={is_editor}
        />

        <hr class="border-none py-3" />

        <hr />

        <hr class="border-none py-3" />

        <ModerationExchanges moderation={moderation} />
      </section>
    </main>
  );
}
