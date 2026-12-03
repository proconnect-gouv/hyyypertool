//

import { card } from "#src/ui/card";
import { About, Identity, Investigation } from "#src/ui/organizations/info";
import type { get_organization_by_id } from "./get_organization_by_id.query";

//

type Organisation = Awaited<ReturnType<typeof get_organization_by_id>>;

export async function Fiche({
  banaticUrl,
  organization,
  siren_organizations_count,
}: {
  banaticUrl: string;
  organization: Organisation;
  siren_organizations_count: number | null;
}) {
  return (
    <section class="grid grid-cols-1 gap-4 md:grid-cols-3">
      <div class={card().base({ class: "md:col-span-2" })}>
        <h1 class="text-blue-france dark:text-blue-france-925">
          « {organization.cached_libelle} »
        </h1>
        <Identity
          organization={organization}
          siren_organizations_count={siren_organizations_count}
        />
        <About organization={organization} />
      </div>
      <div class={card().base()}>
        <Investigation banaticUrl={banaticUrl} organization={organization} />
      </div>
    </section>
  );
}
