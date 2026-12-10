//

import { dedent } from "ts-dedent";
import type { ReplyShortcut } from ".";

//

export const mfa_reset_done: ReplyShortcut = {
  id: "mfa_reset_done",
  label: "2FA reset done",
  content: dedent`
    Bonjour,

    Nous avons réinitialisé la double authentification de votre compte ProConnect.
    Votre compte ProConnect n'est donc plus protégé par l'utilisation d'un code à usage unique ou une clé d'accès, et ce changement est effectif dès maintenant.
    La prochaine fois que vous vous connecterez, vous recevrez un code à 10 chiffres par e-mail.
    Ce code servira à vérifier votre identité et vous permettra d'accéder à votre compte.

    Vous devrez ensuite réactiver la double authentification en choisissant entre un code à usage unique via une application mobile ou une clé d'accès.
    💡 À noter : la double authentification que vous mettez en place est liée à votre compte ProConnect — elle pourra donc vous être demandée sur les autres services en ligne auxquels vous accéderez via ProConnect.

    ⚠️ À LIRE ATTENTIVEMENT

    * Veillez à NE PAS SUPPRIMER l'application mobile ou bureau utilisée pour configurer votre nouvelle double authentification ;
    * Veuillez réaliser des sauvegardes de vos configurations avant tout changement, ou réinitialisation de votre appareil ;
    * Notez quelque part l'application que vous avez choisie pour configurer votre double authentification — vous pourrez consulter cette note si vous oubliez l'application utilisée.

    Nous restons à votre disposition pour tout complément d'information.
  `,
};
