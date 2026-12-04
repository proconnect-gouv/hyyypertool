//

import { IdSchema } from "#src/schema";
import { EmailDomainVerificationEnum } from "@~/identite-proconnect/types";
import { z } from "zod";

//

export const add_params = z.object({
  domain: z.string().trim().min(1),
  "organization_ids[]": z.array(IdSchema).default([]),
  scope: z.enum(["organization", "siren"]).default("organization"),
});

export const siren_query = add_params.pick({ domain: true });

export const patch_query = z.object({
  type: EmailDomainVerificationEnum.extract([
    EmailDomainVerificationEnum.enum.verified,
    EmailDomainVerificationEnum.enum.external,
    EmailDomainVerificationEnum.enum.refused,
  ]),
});

export type PatchQuery = z.infer<typeof patch_query>;
