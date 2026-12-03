//

import { badge } from "#src/ui/badge";
import { formattedPlural } from "#src/ui/plurial";
import { urls } from "#src/urls";
import { computeServicePublicInfo } from "@proconnect-gouv/proconnect.identite/services/organization";
import type { About } from "./About";

//

export function Identity({
  organization,
  siren_organizations_count,
}: {
  organization: Parameters<typeof About>[0]["organization"];
  siren_organizations_count: number | null;
}) {
  const siren = organization.siret.substring(0, 9);
  const { isServicePublic } = computeServicePublicInfo(organization);

  return (
    <div class="mb-6">
      <p class="mb-1 flex flex-wrap items-center gap-2">
        <span class={badge()}>
          {isServicePublic ? "🏛 Administration" : "🏢 Unité légale"}
        </span>
        <span>SIREN {siren.replace(/(\d{3})(?=\d)/g, "$1 ")}</span>
        <span
          class={badge({
            intent: organization.cached_est_active ? "success" : "error",
          })}
        >
          {organization.cached_est_active ? "En activité" : "Fermé"}
        </span>
      </p>
      {siren_organizations_count === null ? null : (
        <p class="mb-0 ml-4">
          └{" "}
          <a
            class="underline"
            href={`${urls.organizations.$url().pathname}?q=${siren}`}
          >
            {siren_organizations_count}{" "}
            {formattedPlural(siren_organizations_count, {
              one: "établissement connu",
              other: "établissements connus",
            })}
          </a>
        </p>
      )}
    </div>
  );
}
