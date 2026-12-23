//

import { island } from "#src/lib/island";
import { ORGANISATION_EVENTS } from "#src/lib/organizations";
import { badge } from "#src/ui/badge";
import { button } from "#src/ui/button";
import { formattedPlural } from "#src/ui/plurial";
import { table } from "#src/ui/table";
import { useState } from "hono/jsx";

//

function promoted_members_intent(count: number) {
  if (count === 0) return "success";
  if (count <= 10) return "warning";
  return "error";
}

//

export interface SirenOrganization {
  eligible: boolean;
  id: number;
  is_origin: boolean;
  label: string;
  promoted_members_count: number;
  siret: string;
  state: string;
  status: string;
}

export interface SirenSelectionProps extends Record<string, unknown> {
  domain: string;
  organizations: SirenOrganization[];
  siren: string;
}

export const SirenSelection = island(
  import.meta.url,
  function SirenSelection({
    domain,
    organizations,
    siren,
  }: SirenSelectionProps) {
    const [checked_ids, set_checked_ids] = useState(
      () =>
        new Set(
          organizations.filter(({ eligible }) => eligible).map(({ id }) => id),
        ),
    );
    const [submission, set_submission] = useState<"idle" | "running">("idle");

    const checked = organizations.filter(({ id }) => checked_ids.has(id));
    const organizations_count = checked.length;
    const members_count = checked.reduce(
      (sum, { promoted_members_count }) => sum + promoted_members_count,
      0,
    );
    const members_text = `${members_count} ${formattedPlural(members_count, { one: "membre promu", other: "membres promus" })}`;
    const organizations_text = `${organizations_count} ${formattedPlural(organizations_count, { one: "organisation", other: "organisations" })}`;

    const toggle = (id: number) =>
      set_checked_ids((ids) => {
        const next = new Set(ids);
        if (!next.delete(id)) next.add(id);
        return next;
      });

    const submit = async () => {
      const confirmed = window.confirm(
        `Ajouter ${domain} comme domaine vérifié et promouvoir ${members_count} ${formattedPlural(members_count, { one: "membre", other: "membres" })} dans ${organizations_text} du SIREN ${siren} ?`,
      );
      if (!confirmed) return;

      set_submission("running");
      try {
        for (const { id } of checked) {
          const response = await fetch(`/organizations/${id}/domains`, {
            body: new URLSearchParams({ domain }),
            method: "PUT",
          });
          if (!response.ok) break;
        }
      } finally {
        document.body.dispatchEvent(
          new CustomEvent(ORGANISATION_EVENTS.enum.DOMAIN_UPDATED),
        );
        document.body.dispatchEvent(
          new CustomEvent(ORGANISATION_EVENTS.enum.MEMBERS_UPDATED),
        );
        set_submission("idle");
      }
    };

    return (
      <div>
        <table class={table()}>
          <caption>
            Organisations du SIREN {siren} : {domain}
          </caption>
          <thead>
            <tr>
              <th>Inclure</th>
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
                eligible,
                id,
                is_origin,
                label,
                promoted_members_count,
                siret,
                state,
                status,
              }) => (
                <tr aria-label={`${label} (${siret})`} key={`${id}`}>
                  <td>
                    <input
                      aria-label={`Inclure ${label} (${siret})`}
                      checked={checked_ids.has(id)}
                      disabled={!eligible}
                      onChange={() => toggle(id)}
                      type="checkbox"
                    />
                  </td>
                  <td>
                    {label}
                    {is_origin ? " (cette organisation)" : null}
                  </td>
                  <td>{siret}</td>
                  <td>{state}</td>
                  <td>{status}</td>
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
        </table>
        <p>
          {members_text} dans {organizations_text}
        </p>
        <button
          class={button()}
          disabled={organizations_count === 0 || submission === "running"}
          onClick={submit}
          type="button"
        >
          Vérifier {domain} sur {organizations_text}
        </button>
      </div>
    );
  },
);
