//

import { badge } from "#src/ui/badge";
import { formattedPlural } from "#src/ui/plurial";
import { urls } from "#src/urls";
import { isSiretValid } from "@proconnect-gouv/proconnect.core/security";
import { computeServicePublicInfo } from "@proconnect-gouv/proconnect.identite/services/organization";
import type { About } from "./About";

//

export function Identity({
  organization,
  siren_siblings_count,
}: {
  organization: Parameters<typeof About>[0]["organization"];
  siren_siblings_count: number | null;
}) {
  const siren = isSiretValid(organization.siret)
    ? organization.siret.substring(0, 9)
    : null;
  const { isServicePublic } = computeServicePublicInfo(organization);

  return (
    <div class="mb-6">
      <p class="mb-1 flex flex-wrap items-center gap-2">
        {isServicePublic && <span class={badge()}>🏛 Administration</span>}
        <span class={badge()}>
          {organization.cached_siege_social ? "Siège social" : "Secondaire"}
        </span>
        {siren && (
          <a
            href={`https://annuaire-entreprises.data.gouv.fr/entreprise/${siren}#etablissements`}
            rel="noopener noreferrer"
            target="_blank"
          >
            SIREN {siren.replace(/(\d{3})(?=\d)/g, "$1 ")}
          </a>
        )}
        <span
          class={badge({
            intent: organization.cached_est_active ? "success" : "error",
          })}
        >
          {organization.cached_est_active ? "En activité" : "Fermé"}
        </span>
      </p>
      {siren && (
        <SirenSiblings
          siren={siren}
          siren_siblings_count={siren_siblings_count}
        />
      )}
    </div>
  );
}

function SirenSiblings({
  siren,
  siren_siblings_count,
}: {
  siren: string;
  siren_siblings_count: number | null;
}) {
  if (siren_siblings_count === null) return <></>;
  if (siren_siblings_count === 0)
    return <p class="mb-0 ml-4">└ aucun autre établissement dans ProConnect</p>;
  return (
    <p class="mb-0 ml-4">
      └{" "}
      <a
        class="underline"
        href={`${urls.organizations.$url().pathname}?q=${siren}`}
      >
        {siren_siblings_count}{" "}
        {formattedPlural(siren_siblings_count, {
          one: "autre établissement",
          other: "autres établissements",
        })}{" "}
        dans ProConnect
      </a>
    </p>
  );
}
