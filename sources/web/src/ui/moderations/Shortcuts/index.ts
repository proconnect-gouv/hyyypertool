//

import { clarify_request } from "./clarify_request";
import { mfa_reset_done } from "./mfa_reset_done";
import { mfa_reset_offer } from "./mfa_reset_offer";

//

export type ReplyShortcut = {
  id: string;
  label: string;
  content: string;
};

export const REPLY_SHORTCUTS: ReplyShortcut[] = [
  mfa_reset_done,
  mfa_reset_offer,
  clarify_request,
];
