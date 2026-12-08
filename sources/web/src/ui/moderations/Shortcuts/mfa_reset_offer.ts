//

import { dedent } from "ts-dedent";
import type { ReplyShortcut } from ".";

//

export const mfa_reset_offer: ReplyShortcut = {
  id: "mfa_reset_offer",
  label: "Proposer la réinitialisation 2FA",
  content: dedent`
    Bonjour,

    Souhaitez-vous que nous lancions la réinitialisation de la double authentification sur votre compte ProConnect ?

    Si oui, votre compte ProConnect ne sera plus protégé par l'utilisation d'un code à usage unique à compter de la réinitialisation.
    La prochaine fois que vous vous connecterez, vous recevrez un code à 10 chiffres par e-mail. Ce code servira à vérifier votre identité et vous permettra d'accéder à votre compte.
    Vous devrez ensuite réactiver la double authentification en choisissant entre un code à usage unique via une application mobile ou une clé d'accès.

    Pour plus d'informations, n'hésitez pas à consulter notre article d'aide en ligne : Configurer la 2FA avec Bitwarden (TOTP ou Passkey) — https://proconnect.crisp.help/fr/article/configurer-la-2fa-avec-bitwarden-totp-ou-passkey-1a6x6i0/

    Dans l'attente de votre retour, je vous souhaite une excellente journée,
  `,
};
