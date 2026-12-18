//

import { hyper_ref } from "#src/html";
import { z_email_domain } from "#src/schema";
import { button } from "#src/ui/button";
import { CopyButton, GoogleSearchButton } from "#src/ui/button/components";
import { card } from "#src/ui/card";
import { badge_description_list } from "#src/ui/list";
import { fr_number_converter } from "#src/ui/number";
import { formattedPlural } from "#src/ui/plurial";
import { table } from "#src/ui/table";
import { LocalTime } from "#src/ui/time";
import { urls } from "#src/urls";
import type { get_authenticators_by_user_id } from "./get_authenticators_by_user_id.query";
import type { get_franceconnect_by_user_id } from "./get_franceconnect_by_user_id.query";
import type { get_recovery_words_by_user_id } from "./get_recovery_words_by_user_id.query";
import type { get_user_by_id } from "./get_user_by_id.query";

//

type Authenticators = Awaited<ReturnType<typeof get_authenticators_by_user_id>>;
type RecoveryWords = Awaited<ReturnType<typeof get_recovery_words_by_user_id>>;
type FranceConnect = Awaited<ReturnType<typeof get_franceconnect_by_user_id>>;
type User = Awaited<ReturnType<typeof get_user_by_id>>;

export async function UserPage({
  authenticators,
  franceconnect,
  is_editor,
  query_activities_count,
  query_moderations_count,
  query_oidc_clients_count,
  query_organizations_count,
  recovery_words,
  user,
}: {
  authenticators: Authenticators;
  franceconnect: FranceConnect;
  is_editor: boolean;
  query_activities_count: Promise<number>;
  query_moderations_count: Promise<number>;
  query_oidc_clients_count: Promise<number>;
  query_organizations_count: Promise<number>;
  recovery_words: RecoveryWords;
  user: User;
}) {
  const $activities_describedby = hyper_ref("user_activities");
  const $organizations_describedby = hyper_ref("user_organizations");
  const $moderations_describedby = hyper_ref("user_moderations");
  const $oidc_clients_describedby = hyper_ref("user_oidc_clients");

  const hx_get_user_activities_props = urls.users[":id"].activities.$hx_get({
    param: { id: user.id },
  });
  const hx_get_user_organizations_props = urls.users[
    ":id"
  ].organizations.$hx_get({
    param: { id: user.id },
    query: { describedby: $organizations_describedby, page_ref: hyper_ref() },
  });
  const hx_get_user_moderations_props = urls.users[":id"].moderations.$hx_get({
    param: { id: user.id },
    query: { describedby: $moderations_describedby },
  });
  const hx_get_user_oidc_clients_props = urls.users[":id"].oidc_clients.$hx_get(
    {
      param: { id: user.id },
      query: { describedby: $oidc_clients_describedby, page_ref: hyper_ref() },
    },
  );

  return (
    <main>
      <div class="bg-blue-france-975 dark:bg-surface py-6">
        <div class="container mx-auto px-4 py-6">
          <h1>👨‍💻 A propos de l'utilisateur</h1>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div class={card().base()}>
              <h1 class="text-blue-france dark:text-blue-france-925">
                « {user.given_name} {user.family_name} »
              </h1>
              <Fiche user={user} />
            </div>
            <div class={card().base()}>
              <AccountInfo user={user} />
            </div>
          </div>
        </div>
      </div>

      <hr class="border-none py-3" />

      <div class="container mx-auto px-4">
        <UserOrganizationsList
          describedby={$organizations_describedby}
          hx_props={hx_get_user_organizations_props}
          query_count={query_organizations_count}
          user={user}
        />

        <hr class="border-none py-3" />

        <UserModerationsList
          describedby={$moderations_describedby}
          hx_props={hx_get_user_moderations_props}
          query_count={query_moderations_count}
          user={user}
        />

        <hr class="border-none py-3" />

        <UserOidcClientsList
          describedby={$oidc_clients_describedby}
          hx_props={hx_get_user_oidc_clients_props}
          query_count={query_oidc_clients_count}
          user={user}
        />

        <hr class="border-none py-3" />

        <UserActivitiesList
          describedby={$activities_describedby}
          hx_props={hx_get_user_activities_props}
          query_count={query_activities_count}
          user={user}
        />
      </div>
      <div class="bg-alt-red-marianne dark:bg-surface py-6">
        <div class="container mx-auto px-4 py-6">
          <UserActions is_editor={is_editor} user={user} />
        </div>
      </div>

      <hr class="border-none py-3" />

      <div aria-describedby="mfa" class="container mx-auto px-4 py-6">
        <h1 id="mfa">🔓 MFA</h1>
        <MFA
          authenticators={authenticators}
          recovery_words={recovery_words}
          user={user}
        />
      </div>

      <hr class="py-3" />

      <div aria-describedby="franceconnect" class="container mx-auto px-4 py-6">
        <h1 id="franceconnect">🪪 FranceConnect</h1>
        <FranceConnectInfo franceconnect={franceconnect} />
      </div>
    </main>
  );
}

async function UserOrganizationsList({
  describedby,
  hx_props,
  query_count,
  user,
}: {
  describedby: string;
  hx_props: Record<string, string>;
  query_count: Promise<number>;
  user: Pick<User, "given_name">;
}) {
  const count = await query_count;

  return (
    <section>
      <details>
        <summary>
          <h1 class="inline-block" id={describedby}>
            🏢 {count}{" "}
            {formattedPlural(count, {
              one: "organisation",
              other: "organisations",
            })}{" "}
            de {user.given_name}
          </h1>
        </summary>
        <div class="max-w-full">
          <div
            {...hx_props}
            hx-target:inherited="this"
            hx-trigger="load"
            class={table()}
          ></div>
        </div>
      </details>
    </section>
  );
}

async function UserModerationsList({
  describedby,
  hx_props,
  query_count,
  user,
}: {
  describedby: string;
  hx_props: Record<string, string>;
  query_count: Promise<number>;
  user: Pick<User, "given_name">;
}) {
  const count = await query_count;

  return (
    <section>
      <details>
        <summary>
          <h1 class="inline-block" id={describedby}>
            🛂 {count}{" "}
            {formattedPlural(count, {
              one: "modération",
              other: "modérations",
            })}{" "}
            de {user.given_name}
          </h1>
        </summary>
        <div class="max-w-full">
          <div
            {...hx_props}
            hx-target:inherited="this"
            hx-trigger="load"
            class={table()}
          ></div>
        </div>
      </details>
    </section>
  );
}

async function UserOidcClientsList({
  describedby,
  hx_props,
  query_count,
  user,
}: {
  describedby: string;
  hx_props: Record<string, string>;
  query_count: Promise<number>;
  user: Pick<User, "given_name">;
}) {
  const count = await query_count;

  return (
    <section>
      <details>
        <summary>
          <h1 class="inline-block" id={describedby}>
            🔐 {count}{" "}
            {formattedPlural(count, {
              one: "connexion",
              other: "connexions",
            })}{" "}
            de {user.given_name}
          </h1>
        </summary>
        <div class="max-w-full">
          <div
            {...hx_props}
            hx-target:inherited="this"
            hx-trigger="load"
            class={table()}
          ></div>
        </div>
      </details>
    </section>
  );
}

async function UserActivitiesList({
  describedby,
  hx_props,
  query_count,
  user,
}: {
  describedby: string;
  hx_props: Record<string, string>;
  query_count: Promise<number>;
  user: Pick<User, "given_name">;
}) {
  const count = await query_count;

  return (
    <section>
      <details>
        <summary>
          <h1 class="inline-block" id={describedby}>
            🕓 {count}{" "}
            {formattedPlural(count, {
              one: "activité",
              other: "activités",
            })}{" "}
            de {user.given_name}
          </h1>
        </summary>
        <div class="max-w-full">
          <div
            {...hx_props}
            hx-target:inherited="this"
            hx-trigger="load"
            class={table()}
          ></div>
        </div>
      </details>
    </section>
  );
}

async function MFA({
  user,
  authenticators,
  recovery_words,
}: {
  user: User;
  authenticators: Authenticators;
  recovery_words: RecoveryWords;
}) {
  const hasTOTP = user.totp_key_verified_at !== null;
  const hasPasskeys = authenticators && authenticators.length > 0;
  const hasMFA = hasTOTP || hasPasskeys;

  if (!hasMFA) {
    return <p>L'utilisateur n'a pas de MFA configurée.</p>;
  }

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <div aria-describedby="totp" class={card().base()}>
        <h2 class="text-blue-france dark:text-blue-france-925" id="totp">
          TOTP
        </h2>
        <p class="mb-1">
          <b>TOTP enrôlé le :</b> <LocalTime date={user.totp_key_verified_at} />
        </p>
        <p class="mb-1">
          <b>Force la 2FA sur tous les sites :</b>{" "}
          {user.force_2fa ? "✅" : "❌"}
        </p>
      </div>
      {authenticators.map((authenticator) => (
        <div
          aria-describedby={`passkey-${authenticator.credential_id}`}
          class={card().base()}
        >
          <h2
            class="text-blue-france dark:text-blue-france-925"
            id={`passkey-${authenticator.credential_id}`}
          >
            Passkey - {authenticator.display_name}
          </h2>
          <p class="mb-1">
            <b>Création :</b> <LocalTime date={authenticator.created_at} />
          </p>
          <p class="mb-1">
            <b>Dernière utilisation :</b>{" "}
            <LocalTime date={authenticator.last_used_at} />
          </p>
          <p class="mb-1">
            <b>Nombre d'utilisation :</b> {authenticator.usage_count}
          </p>
        </div>
      ))}
      <div aria-describedby="recovery-words" class={card().base()}>
        <h2
          class="text-blue-france dark:text-blue-france-925"
          id="recovery-words"
        >
          Mots de secours
        </h2>
        {recovery_words ? (
          <p class="mb-1">
            <b>Création :</b> <LocalTime date={recovery_words.created_at} />
          </p>
        ) : (
          <p class="mb-1">❌ Non configurés</p>
        )}
      </div>
    </div>
  );
}

function FranceConnectInfo({
  franceconnect,
}: {
  franceconnect: FranceConnect;
}) {
  if (!franceconnect) {
    return <p>L'utilisateur n'a pas de données FranceConnect.</p>;
  }

  const { base, dd, dt } = badge_description_list();

  return (
    <div class={card().base()}>
      <dl class={base({ className: "grid-cols-[150px_1fr]" })}>
        <dt class={dt()}>sub</dt>
        <dd class={dd()}>
          <b>{franceconnect.sub}</b>
        </dd>

        <dt class={dt()}>prénom</dt>
        <dd class={dd()}>
          <b>{franceconnect.given_name}</b>
        </dd>

        <dt class={dt()}>nom</dt>
        <dd class={dd()}>
          <b>{franceconnect.family_name}</b>
        </dd>

        <dt class={dt()}>genre</dt>
        <dd class={dd()}>
          <b>{franceconnect.gender}</b>
        </dd>

        <dt class={dt()}>pseudo</dt>
        <dd class={dd()}>
          <b>{franceconnect.preferred_username}</b>
        </dd>

        <dt class={dt()}>créé le</dt>
        <dd class={dd()}>
          <b>
            <LocalTime date={franceconnect.created_at} />
          </b>
        </dd>

        <dt class={dt()}>mis à jour le</dt>
        <dd class={dd()}>
          <b>
            <LocalTime date={franceconnect.updated_at} />
          </b>
        </dd>
      </dl>
    </div>
  );
}

function UserActions({ is_editor, user }: { is_editor: boolean; user: User }) {
  if (!is_editor) return null;
  return <Actions user={user} />;
}

async function Actions({ user }: { user: User }) {
  const { id } = user;

  return (
    <div>
      <div class="flex justify-between gap-1">
        <button
          class={button({ intent: "danger" })}
          {...urls.users[":id"].reset.email_verified.$hx_patch({
            param: { id: id },
          })}
          hx-swap="none"
        >
          🚫 révoquer l’identité
        </button>
        <button
          class={button({ intent: "danger" })}
          hx-confirm={"Confirmez-vous la réinitialisation du mot de passe ?"}
          {...urls.users[":id"].reset.password.$hx_patch({
            param: { id: id },
          })}
          hx-swap="none"
        >
          🔐 réinitialiser le mot de passe
        </button>
        <button
          class={button({ intent: "danger" })}
          hx-confirm={
            "Confirmez-vous la révocation des données FranceConnect ?"
          }
          {...urls.users[":id"].reset.france_connect.$hx_patch({
            param: { id: id },
          })}
          hx-swap="none"
        >
          🪪 révoquer les données FranceConnect
        </button>
        <button
          class={button({ intent: "danger" })}
          hx-confirm={"Confirmez-vous la réinitialisation de la MFA ?"}
          {...urls.users[":id"].reset.mfa.$hx_patch({
            param: { id: id },
          })}
          hx-swap="none"
        >
          📵 réinitialiser la MFA
        </button>
      </div>
      <button
        class={button({ class: "mt-5 w-full justify-center", intent: "dark" })}
        hx-confirm={"Confirmez-vous la suppression de ce compte ?"}
        hx-swap="none"
        {...urls.users[":id"].$hx_delete({
          param: { id: id },
        })}
      >
        🗑️ supprimer définitivement ce compte
      </button>
    </div>
  );
}

function Fiche({ user }: { user: User }) {
  const { base, dd, dt } = badge_description_list();

  const domain = z_email_domain.parse(user.email);

  return (
    <dl class={base({ className: "grid-cols-[100px_1fr]" })}>
      <dt class={dt()}>id</dt>
      <dd class={dd()}>
        <b>{user.id}</b>
      </dd>

      <dt class={dt()}>email</dt>
      <dd class={`${dd()} space-x-2`}>
        <b> {user.email}</b>
        <CopyButton
          class="p-0 leading-none"
          text={user.email}
          title="Copier l'email"
          variant={{ size: "sm", type: "tertiary" }}
        />
      </dd>

      <dt class={dt()}>domain</dt>
      <dd class={`${dd()} space-x-2`}>
        <b> {domain}</b>
        <CopyButton
          class="p-0 leading-none"
          text={domain}
          title="Copier le nom de domaine"
          variant={{ size: "sm", type: "tertiary" }}
        />

        <GoogleSearchButton
          class={button({ class: "align-bottom", size: "sm" })}
          query={domain}
        >
          Vérifier le nom de domaine
        </GoogleSearchButton>
      </dd>

      <dt class={dt()}>prénom</dt>
      <dd class={dd()}>
        <b>{user.given_name}</b>
      </dd>

      <dt class={dt()}>nom</dt>
      <dd class={dd()}>
        <b>{user.family_name}</b>
      </dd>

      <dt class={dt()}>téléphone</dt>
      <dd class={dd()}>
        <b>{user.phone_number}</b>
      </dd>

      <dt class={dt()}>fonction</dt>
      <dd class={dd()}>
        <b>{user.job}</b>
      </dd>
    </dl>
  );
}

function AccountInfo({ user }: { user: User }) {
  const { base, dd, dt } = badge_description_list();

  return (
    <dl class={base()}>
      <dt class={dt()}>Nombre de connection</dt>
      <dd class={dd()}>
        <b>{fr_number_converter.format(user.sign_in_count)}</b>
      </dd>

      <dt class={dt()}>Création</dt>
      <dd class={dd()}>
        <b>
          <LocalTime date={user.created_at} />
        </b>
      </dd>

      <dt class={dt()}>Dernière connection</dt>
      <dd class={dd()}>
        <b>
          <LocalTime date={user.last_sign_in_at} />
        </b>
      </dd>

      <dt class={dt()}>Dernière modification</dt>
      <dd class={dd()}>
        <b>
          <LocalTime date={user.updated_at} />
        </b>
      </dd>

      <dt class={dt()}>Email vérifié</dt>
      <dd class={dd()}>
        <b>{user.email_verified ? "✅" : "❌"}</b>
      </dd>

      <dt class={dt()}>Email vérifié envoyé le</dt>
      <dd class={dd()}>
        <b>
          <LocalTime date={user.verify_email_sent_at} />
        </b>
      </dd>

      <dt class={dt()}>Demande de changement de mot de passe envoyé</dt>
      <dd class={dd()}>
        <b>
          <LocalTime date={user.reset_password_sent_at} />
        </b>
      </dd>
    </dl>
  );
}
