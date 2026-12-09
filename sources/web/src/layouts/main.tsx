//

import type { HyyyperUser } from "#src/middleware/auth";
import type { AppContext } from "#src/middleware/context";
import { z_username } from "#src/schema";
import { badge } from "#src/ui/badge";
import { button } from "#src/ui/button";
import { header, MARIANNE_LOGO_URL, MOTTO_LOGO_URL, nav } from "#src/ui/header";
import { Svg } from "#src/ui/icons/components";
import { NotificationContainer } from "#src/ui/notifications";
import { urls } from "#src/urls";
import { roles } from "@~/hyyyperbase";
import type { PropsWithChildren } from "hono/jsx";
import { useRequestContext } from "hono/jsx-renderer";
import { routePath } from "hono/route";
import { RootLayout } from "./root";

export function MainLayout({ children }: PropsWithChildren) {
  //
  const {
    var: { userinfo, hyyyper_user },
  } = useRequestContext<AppContext>();
  const username = z_username.parse(userinfo);
  return (
    <RootLayout>
      <a
        href="#main-content"
        aria-label="Aller au contenu principal"
        class="fixed top-2 left-2 z-50 rounded bg-white px-4 py-2 text-sm shadow-lg not-focus:absolute not-focus:h-px not-focus:w-px not-focus:overflow-hidden not-focus:whitespace-nowrap not-focus:[clip-path:inset(50%)]"
      >
        Aller au contenu principal
      </a>
      <Header
        username={username}
        email={userinfo?.email}
        hyyyper_user={hyyyper_user}
      />
      <div id="main-content" tabindex={-1}>
        {children}
      </div>
      <NotificationContainer />
    </RootLayout>
  );
}

//

function Header({
  username,
  email,
  hyyyper_user,
}: {
  username?: string;
  email?: string | undefined;
  hyyyper_user: HyyyperUser;
}) {
  const { base, body, body_row, container, menu } = header();
  return (
    <header role="banner" class={base()}>
      <div class={body()}>
        <div class={container()}>
          <div class={body_row()}>
            <Brand />
            <UserMenu
              username={username}
              email={email}
              hyyyper_user={hyyyper_user}
            />
          </div>
        </div>
      </div>

      <div class={menu()}>
        <div class={container()}>
          <Nav />
        </div>
      </div>
    </header>
  );
}

function Brand() {
  const { brand, brand_top, logo, service, service_tagline, service_title } =
    header();
  return (
    <div class={brand()}>
      <div class={brand_top()}>
        <div>
          <p
            class={logo()}
            style={`--logo-bg: ${MARIANNE_LOGO_URL}; --motto-bg: ${MOTTO_LOGO_URL}`}
          >
            République
            <br />
            Française
          </p>
        </div>
      </div>
      <div class={service()}>
        <a href="/" title="Accueil ">
          <p class={service_title()}>Hyyypertool</p>
        </a>
        <p class={service_tagline()}>hyyyyyyyypertool</p>
      </div>
    </div>
  );
}

function UserMenu({
  username,
  email,
  hyyyper_user,
}: {
  username?: string | undefined;
  email?: string | undefined;
  hyyyper_user: HyyyperUser;
}) {
  const is_admin = hyyyper_user.role === roles.enum.admin;
  const $menu = "account-menu";
  const { tools, tools_links } = header();

  return (
    <div class={tools()}>
      <div class={tools_links()}>
        <ThemeToggle />
        <div class="inline-block">
          <button
            aria-controls={$menu}
            aria-haspopup="menu"
            class={button({ type: "tertiary" })}
            popovertarget={$menu}
            style={`anchor-name: --${$menu}`}
            title="Mon espace"
            type="button"
          >
            Mon espace
          </button>
          <div
            class="border-border bg-background absolute m-0 mt-1 rounded border p-0 text-inherit shadow-lg [position-area:bottom_span-left]"
            id={$menu}
            popover="auto"
            role="menu"
            style={`position-anchor: --${$menu}`}
          >
            <div class="border-border border-b px-4 py-3">
              <p class="mb-1 font-semibold whitespace-nowrap">
                {username}{" "}
                <span class={badge({ intent: role_intent(hyyyper_user.role) })}>
                  {hyyyper_user.role}
                </span>
              </p>
              {email ? (
                <p class="text-text-muted mb-0 text-sm">{email}</p>
              ) : undefined}
            </div>
            <ul class="m-0 list-none p-0">
              {is_admin ? (
                <li>
                  <a
                    class="hover:bg-surface flex items-center gap-2 px-4 py-2 text-sm"
                    href={urls.admin.team.$url().pathname}
                  >
                    Gestion de l'équipe
                  </a>
                </li>
              ) : undefined}
              <li>
                <a
                  class="hover:bg-surface flex items-center gap-2 px-4 py-2 text-sm"
                  href={urls.auth.logout.$url().pathname}
                >
                  <Svg name="logout" />
                  Se deconnecter
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function role_intent(role: string) {
  return role === roles.enum.admin
    ? ("info" as const)
    : role === roles.enum.moderator
      ? ("warning" as const)
      : undefined;
}

function Nav() {
  const route_path = routePath(useRequestContext());
  const { base, list, item, link } = nav();

  return (
    <nav
      class={base()}
      id="navigation-494"
      role="navigation"
      aria-label="Menu principal"
    >
      <ul class={list()}>
        <li class={item()}>
          <a
            aria-current={route_path.startsWith("/moderations")}
            class={link()}
            href={urls.moderations.$url().pathname}
            target="_self"
          >
            Moderations
          </a>
        </li>
        <li class={item()}>
          <a
            aria-current={route_path.startsWith("/users")}
            class={link()}
            href={urls.users.$url().pathname}
            target="_self"
          >
            Utilisateurs
          </a>
        </li>
        <li class={item()}>
          <a
            aria-current={
              route_path.startsWith("/organizations") &&
              !route_path.startsWith("/organizations/domains")
            }
            class={link()}
            href={urls.organizations.$url().pathname}
            target="_self"
          >
            Organisations
          </a>
        </li>
        <li class={item()}>
          <a
            aria-current={route_path.startsWith("/organizations/domains")}
            class={link()}
            href={urls.organizations.domains.$url().pathname}
            target="_self"
          >
            Domaines à vérifier
          </a>
        </li>
        <li class={item()}>
          <a
            aria-current={route_path.startsWith("/domains-deliverability")}
            class={link()}
            href={urls["domains-deliverability"].$url().pathname}
            target="_self"
          >
            Délivrabilité des domaines
          </a>
        </li>
        <li class={item()}>
          <a
            aria-current={route_path.startsWith("/response-templates")}
            class={link()}
            href={urls["response-templates"].$url().pathname}
            target="_self"
          >
            Templates de réponse
          </a>
        </li>
        <li class={item()}>
          <a
            aria-current={route_path.startsWith("/activity")}
            class={link()}
            href={urls.activity.$url().pathname}
            target="_self"
          >
            Journal d’activité
          </a>
        </li>
      </ul>
    </nav>
  );
}

export function ThemeToggle() {
  return (
    <button
      type="button"
      role="switch"
      aria-label="Basculer le mode nuit"
      class="border-border bg-surface-muted relative mr-2 inline-flex h-7 w-13 cursor-pointer items-center rounded-full border transition-colors"
      data-dark-toggle
    >
      <span class="thumb bg-background pointer-events-none absolute left-0.5 flex h-5.5 w-5.5 items-center justify-center rounded-full text-sm transition-transform dark:translate-x-6">
        🌙
      </span>
    </button>
  );
}
