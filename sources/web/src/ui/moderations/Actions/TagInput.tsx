import { validate_form_fields } from "#src/lib/moderations/schema";
import { tags_group } from "#src/ui/form";
import { tag } from "#src/ui/tag";
import {
  VerificationTypeSchema,
  type VerificationType,
} from "@~/identite-proconnect/types";

const verificationType: Array<[VerificationType | "", string]> = [
  ["", "Aucun"],
  [VerificationTypeSchema.enum.official_contact_email, "Mail officiel"],
  [
    VerificationTypeSchema.enum.in_liste_dirigeants_rna,
    "Liste des dirigeants RNA",
  ],
  [
    VerificationTypeSchema.enum.in_liste_dirigeants_rne,
    "Liste des dirigeants RNE",
  ],
  [VerificationTypeSchema.enum.proof_received, "Justificatif transmis"],
  [
    VerificationTypeSchema.enum.ordre_professionnel_domain,
    "Domaine d'ordre professionnel",
  ],
];

export function TagInput() {
  return (
    <ul class={tags_group()}>
      {verificationType.map(([value, key]) => (
        <li key={key}>
          <label class={tag()}>
            <input
              hidden
              class="m-1"
              type="radio"
              value={value}
              name={validate_form_fields.verification_type}
              checked={value === ""}
            />
            {key}
          </label>
        </li>
      ))}
    </ul>
  );
}
