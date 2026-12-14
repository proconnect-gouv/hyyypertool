//

import { IdSchema } from "#src/schema";
import { EmailDomainVerificationEnum } from "@~/identite-proconnect/types";
import { z } from "zod";

//

export const SIREN_PANEL_ID = "siren_panel";

export const add_params = z.object({
  cause_activity_id: IdSchema.optional(),
  domain: z.string().trim().min(1),
});

export const id_list = z
  .string()
  .transform((ids) => ids.split(","))
  .pipe(z.array(IdSchema));

export const siren_query = add_params
  .pick({ domain: true })
  .extend({ unchecked: id_list.optional() });

export const patch_query = z.object({
  type: EmailDomainVerificationEnum.extract([
    EmailDomainVerificationEnum.enum.verified,
    EmailDomainVerificationEnum.enum.external,
    EmailDomainVerificationEnum.enum.refused,
  ]),
});

export type PatchQuery = z.infer<typeof patch_query>;
