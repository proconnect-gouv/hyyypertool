//

import { hx_trigger_from_body, hx_trigger_load } from "#src/htmx";
import { ORGANISATION_EVENTS } from "#src/lib/organizations";
import { Loader } from "#src/ui/loader";
import { formattedPlural } from "#src/ui/plurial";
import { urls } from "#src/urls";

//

type Props = {
  organization: { id: number };
  query_domain_count: Promise<number>;
};
export async function DomainsByOrganization(props: Props) {
  const $describedby = "domains_by_organization";
  const { organization, query_domain_count } = props;
  const count = await query_domain_count;
  const query_domains_by_organization_id = urls.organizations[
    ":id"
  ].domains.$hx_get({
    param: {
      id: organization.id,
    },
    query: { describedby: $describedby },
  });

  return (
    <section>
      <details>
        <summary>
          <h3 class="inline-block" id={$describedby}>
            🌐 <DomainsByOrganizationCount count={count} /> dans l’organisation
          </h3>
        </summary>
        <div
          {...query_domains_by_organization_id}
          class="mb-10"
          hx-morph-skip-children
          hx-trigger={[
            hx_trigger_load(),
            ...hx_trigger_from_body([ORGANISATION_EVENTS.enum.DOMAIN_UPDATED]),
          ].join(", ")}
        >
          <center>
            <Loader />
          </center>
        </div>
      </details>
    </section>
  );
}

export function DomainsByOrganizationCount({
  count,
  ...props
}: {
  count: number;
  "hx-swap-oob"?: "true";
}) {
  return (
    <span id="domains_by_organization_count" {...props}>
      {count}{" "}
      {formattedPlural(count, {
        one: "domaine connu",
        other: "domaines connus",
      })}
    </span>
  );
}
