//

import { island } from "#src/lib/island";
import { ORGANISATION_EVENTS } from "#src/lib/organizations";
import { badge } from "#src/ui/badge";
import { button } from "#src/ui/button";
import { Svg } from "#src/ui/icons/components";
import { Loader } from "#src/ui/loader";
import { alert } from "#src/ui/notice";
import { formattedPlural } from "#src/ui/plurial";
import { table } from "#src/ui/table";
import { useEffect, useState } from "hono/jsx";
import { match } from "ts-pattern";
import { z } from "zod";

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
  cause_activity_id: number | null;
  domain: string;
  organizations: SirenOrganization[];
  siren: string;
  unchecked_ids?: number[];
}

type RowRequest =
  | { kind: "idle" }
  | { kind: "queued" }
  | { kind: "running" }
  | { kind: "done" }
  | { kind: "failed"; message: string };

export const SirenSelection = island(
  import.meta.url,
  function SirenSelection({
    cause_activity_id,
    domain,
    organizations,
    siren,
    unchecked_ids = [],
  }: SirenSelectionProps) {
    const [checked_ids, set_checked_ids] = useState(
      () =>
        new Set(
          organizations
            .filter(
              ({ eligible, id }) => eligible && !unchecked_ids.includes(id),
            )
            .map(({ id }) => id),
        ),
    );
    useEffect(() => {
      const url = new URL(window.location.href);
      const unchecked = organizations
        .filter(({ eligible, id }) => eligible && !checked_ids.has(id))
        .map(({ id }) => id);
      url.searchParams.set("siren_domain", domain);
      if (unchecked.length === 0) url.searchParams.delete("siren_unchecked");
      else url.searchParams.set("siren_unchecked", unchecked.join(","));
      window.history.replaceState(window.history.state, "", url);
    }, [checked_ids]);
    const [requests, set_requests] = useState<ReadonlyMap<number, RowRequest>>(
      () => new Map(),
    );

    const busy = [...requests.values()].some(
      ({ kind }) => kind === "queued" || kind === "running",
    );
    const checked = organizations.filter(
      ({ id }) =>
        checked_ids.has(id) && (requests.get(id)?.kind ?? "idle") === "idle",
    );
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

    const run = async (ids: number[]) => {
      set_requests((previous) => {
        const next = new Map(previous);
        for (const id of ids) next.set(id, { kind: "queued" });
        return next;
      });
      for (const organization_id of ids) {
        set_requests((previous) =>
          new Map(previous).set(organization_id, { kind: "running" }),
        );
        const request = await put_domain({
          cause_activity_id,
          domain,
          organization_id,
        });
        set_requests((previous) =>
          new Map(previous).set(organization_id, request),
        );
      }
      document.body.dispatchEvent(
        new CustomEvent(ORGANISATION_EVENTS.enum.DOMAIN_UPDATED),
      );
      document.body.dispatchEvent(
        new CustomEvent(ORGANISATION_EVENTS.enum.MEMBERS_UPDATED),
      );
    };

    const submit = () => {
      const confirmed = window.confirm(
        `Ajouter ${domain} comme domaine vérifié et promouvoir ${members_count} ${formattedPlural(members_count, { one: "membre", other: "membres" })} dans ${organizations_text} du SIREN ${siren} ?`,
      );
      if (!confirmed) return;

      return run(checked.map(({ id }) => id));
    };

    const { base: alert_base, title: alert_title } = alert({ intent: "error" });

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
            {organizations.flatMap(
              ({
                eligible,
                id,
                is_origin,
                label,
                promoted_members_count,
                siret,
                state,
                status,
              }) => {
                const request: RowRequest = requests.get(id) ?? {
                  kind: "idle",
                };
                return [
                  <tr
                    aria-label={`${label} (${siret})`}
                    class={request.kind === "failed" ? "opacity-50" : undefined}
                    key={`${id}`}
                  >
                    <td>
                      <input
                        aria-label={`Inclure ${label} (${siret})`}
                        checked={checked_ids.has(id)}
                        disabled={!eligible || busy || request.kind !== "idle"}
                        onChange={() => toggle(id)}
                        type="checkbox"
                      />
                      <RequestMark request={request} />
                    </td>
                    <td>
                      {is_origin ? (
                        `${label} (cette organisation)`
                      ) : (
                        <a href={`/organizations/${id}`}>{label}</a>
                      )}
                    </td>
                    <td>{siret}</td>
                    <td>{state}</td>
                    <td>{status}</td>
                    <td>
                      <span
                        aria-label={`${promoted_members_count} ${formattedPlural(promoted_members_count, { one: "membre promu", other: "membres promus" })}`}
                        class={badge({
                          intent: promoted_members_intent(
                            promoted_members_count,
                          ),
                        })}
                      >
                        {promoted_members_count}
                      </span>
                    </td>
                  </tr>,
                  request.kind === "failed" ? (
                    <tr key={`${id}-failed`}>
                      <td colspan={6}>
                        <div class={alert_base()} role="alert">
                          <p class={alert_title()}>
                            Échec de l'ajout de {domain} à {label}
                          </p>
                          <p>{request.message}</p>
                          <button
                            class={button({ size: "sm" })}
                            disabled={busy}
                            onClick={() => run([id])}
                            type="button"
                          >
                            Réessayer
                          </button>
                        </div>
                      </td>
                    </tr>
                  ) : null,
                ];
              },
            )}
          </tbody>
        </table>
        <p>
          {members_text} dans {organizations_text}
        </p>
        <button
          class={button()}
          disabled={organizations_count === 0 || busy}
          onClick={submit}
          type="button"
        >
          Vérifier {domain} sur {organizations_text}
        </button>
      </div>
    );
  },
);

//

function RequestMark({ request }: { request: RowRequest }) {
  return match(request)
    .with({ kind: "done" }, () => (
      <span aria-label="Domaine ajouté" class="text-label-success" role="img">
        <Svg name="check" />
      </span>
    ))
    .with({ kind: "queued" }, () => <span>en attente</span>)
    .with({ kind: "running" }, () => (
      <Loader aria-label="Ajout en cours" class="h-4 w-4 border-2" />
    ))
    .with({ kind: "failed" }, { kind: "idle" }, () => null)
    .exhaustive();
}

async function put_domain({
  cause_activity_id,
  domain,
  organization_id,
}: {
  cause_activity_id: number | null;
  domain: string;
  organization_id: number;
}) {
  try {
    const response = await fetch(`/organizations/${organization_id}/domains`, {
      body: new URLSearchParams(
        cause_activity_id === null
          ? { domain }
          : { cause_activity_id: `${cause_activity_id}`, domain },
      ),
      method: "PUT",
    });
    if (response.ok) return { kind: "done" } as const;
    return {
      kind: "failed",
      message: await failure_message(response),
    } as const;
  } catch (error) {
    return {
      kind: "failed",
      message: error instanceof Error ? error.message : String(error),
    } as const;
  }
}

const validation_failure = z.object({
  error: z.object({ message: z.string() }),
});
const validation_issues = z.array(z.object({ message: z.string() }));

async function failure_message(response: Response) {
  const body = await response.text();
  const content_type = response.headers.get("Content-Type") ?? "";
  const message = content_type.startsWith("application/json")
    ? validation_message(body)
    : content_type.startsWith("text/html")
      ? new DOMParser()
          .parseFromString(body, "text/html")
          .querySelector(".not-found-error pre")?.textContent
      : body;
  return message?.trim() || `HTTP ${response.status}`;
}

function validation_message(body: string) {
  const failure = validation_failure.safeParse(parse_json(body));
  if (!failure.success) return undefined;
  const issues = validation_issues.safeParse(
    parse_json(failure.data.error.message),
  );
  return issues.success
    ? issues.data.map(({ message }) => message).join(", ")
    : undefined;
}

function parse_json(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return undefined;
  }
}
