//

import { dedent } from "ts-dedent";
import type { ReplyShortcut } from ".";

//

export const clarify_request: ReplyShortcut = {
  id: "clarify_request",
  label: "Demander de préciser le besoin",
  content: dedent`
    Bonjour,

    Afin que nous puissions vous assister, pourriez-vous préciser votre besoin et son lien avec ProConnect ?

    Dans l'attente de vous lire,
  `,
};
