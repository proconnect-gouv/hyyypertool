//

import { MODERATION_TYPES } from "#src/types";
import consola from "consola";
import type { IdentiteProconnectPgDatabase } from "..";
import { schema } from "..";
import { insert_activities } from "./activities";
import { insert_nordPass_authenticator } from "./authenticators/nordPass";
import { insert_1Password_authenticator } from "./authenticators/onePassword";
import { insert_email_deliverability_whitelist } from "./email_deliverability_whitelist";
import { insert_annuaire_entreprises } from "./oidc_clients/annuaire_entreprises";
import { insert_resana } from "./oidc_clients/resana";
import { insert_tchap } from "./oidc_clients/tchap";
import { insert_abracadabra } from "./organizations/abracadabra";
import { insert_aldp } from "./organizations/aldp";
import { insert_bosch_france } from "./organizations/bosch_france";
import { insert_bosch_rexroth } from "./organizations/bosch_rexroth";
import { insert_commune_de_pompierre } from "./organizations/commune_de_pompierre";
import { insert_dengi } from "./organizations/dengi";
import { insert_dinum } from "./organizations/dinum";
import { insert_insee_nantes } from "./organizations/insee_nantes";
import { insert_sak } from "./organizations/sak";
import { insert_yes_we_hack } from "./organizations/yes_we_hack";
import { insert_jeanbon } from "./users/jeanbon";
import { insert_jeandre } from "./users/jeandre";
import { insert_jeanyeshack } from "./users/jeanyeshack";
import { insert_mariebon } from "./users/mariebon";
import { insert_pierrebon } from "./users/pierrebon";
import { insert_raphael } from "./users/raphael";
import { insert_raphael_alpha } from "./users/raphael_alpha";
import { insert_richardbon } from "./users/richardbon";
import { insert_jean_bon_oidc_connections } from "./users_oidc_clients/jean_bon";
import { insert_raphael_oidc_connections } from "./users_oidc_clients/raphael";

//

export async function insert_database(db: IdentiteProconnectPgDatabase) {
  try {
    const raphael = await insert_raphael(db);
    consola.verbose(
      `🌱 INSERT user ${raphael.given_name} ${raphael.family_name}`,
    );
    const raphael_alpha = await insert_raphael_alpha(db);
    consola.verbose(
      `🌱 INSERT user ${raphael_alpha.given_name} ${raphael_alpha.family_name}`,
    );
    const jean_yeshack = await insert_jeanyeshack(db);
    consola.verbose(
      `🌱 INSERT user ${jean_yeshack.given_name} ${jean_yeshack.family_name}`,
    );
    const jean_bon = await insert_jeanbon(db);
    consola.verbose(
      `🌱 INSERT user ${jean_bon.given_name} ${jean_bon.family_name}`,
    );
    const jean_dre = await insert_jeandre(db);
    consola.verbose(
      `🌱 INSERT user ${jean_dre.given_name} ${jean_dre.family_name}`,
    );
    const pierre_bon = await insert_pierrebon(db);
    consola.verbose(
      `🌱 INSERT user ${pierre_bon.given_name} ${pierre_bon.family_name}`,
    );
    const richard_bon = await insert_richardbon(db);
    consola.verbose(
      `🌱 INSERT user ${richard_bon.given_name} ${richard_bon.family_name}`,
    );
    const marie_bon = await insert_mariebon(db);
    consola.verbose(`🌱 INSERT user (id: ${marie_bon})`);

    const whitelisted_domains = await insert_email_deliverability_whitelist(db);
    consola.verbose(
      `🌱 INSERT ${whitelisted_domains.length} whitelisted email domains`,
    );

    //

    const dinum = await insert_dinum(db);
    consola.verbose(`🌱 INSERT organization ${dinum.cached_nom_complet}`);
    const insee_nantes = await insert_insee_nantes(db);
    consola.verbose(`🌱 INSERT organization ${insee_nantes.cached_libelle}`);
    const aldp = await insert_aldp(db);
    consola.verbose(`🌱 INSERT organization ${aldp.cached_nom_complet}`);
    const abracadabra = await insert_abracadabra(db);
    consola.verbose(`🌱 INSERT organization ${abracadabra.cached_nom_complet}`);
    const dengi = await insert_dengi(db);
    consola.verbose(`🌱 INSERT organization ${dengi.cached_nom_complet}`);
    const bosch_france = await insert_bosch_france(db);
    consola.verbose(`🌱 INSERT organization (id: ${bosch_france})`);
    const bosch_rexroth = await insert_bosch_rexroth(db);
    consola.verbose(`🌱 INSERT organization (id: ${bosch_rexroth})`);

    const sak = await insert_sak(db);
    consola.verbose(`🌱 INSERT organization ${sak.cached_nom_complet}`);
    const yes_we_hack = await insert_yes_we_hack(db);
    consola.verbose(`🌱 INSERT organization yes_we_hack (id: ${yes_we_hack})`);
    const commune_de_pompierre = await insert_commune_de_pompierre(db);
    consola.verbose(
      `🌱 INSERT organization commune_de_pompierre (id: ${commune_de_pompierre})`,
    );

    //

    await insert_users_organizations(db, {
      organization_id: dinum.id,
      user_id: raphael.id,
      verification_type: "domain_not_verified_yet",
    });
    consola.verbose(
      `🌱 INSERT ${raphael.given_name} join ${dinum.cached_libelle} `,
    );

    await insert_users_organizations(db, {
      organization_id: bosch_rexroth,
      user_id: marie_bon,
      verification_type: "domain_not_verified_yet",
    });
    consola.verbose(`🌱 INSERT ${marie_bon} join ${bosch_rexroth}`);

    //

    const [{ id: jean_bon_dinum_moderation_id } = { id: NaN }] =
      await insert_moderation(db, {
        created_at: "2011-11-11T12:11:11+02:00",
        organization_id: dinum.id,
        sp_name: "Annuaire des entreprises",
        type: MODERATION_TYPES.enum.organization_join_block,
        user_id: jean_bon.id,
        ticket_id: "session_jean_dinum",
        status: "pending",
      });
    consola.verbose(
      `🌱 INSERT ${jean_bon.given_name} wants to join ${dinum.cached_libelle}`,
    );

    await insert_moderation(db, {
      created_at: "2011-11-11T01:02:59+02:00",
      organization_id: abracadabra.id,
      sp_name: "data.gouv.fr",
      status: "pending",
      ticket_id: "session_jean_abracadabra",
      type: MODERATION_TYPES.enum.organization_join_block,
      user_id: jean_bon.id,
    });
    consola.verbose(
      `🌱 INSERT ${jean_bon.given_name} wants to join ${abracadabra.cached_libelle}`,
    );

    await insert_moderation(db, {
      created_at: "2011-11-11T01:03:15+02:00",
      organization_id: abracadabra.id,
      sp_name: "Tchap",
      status: "pending",
      ticket_id: "session_jean_dre_abracadabra",
      type: MODERATION_TYPES.enum.organization_join_block,
      user_id: jean_dre.id,
    });
    consola.verbose(
      `🌱 INSERT ${jean_dre.given_name} wants to join ${abracadabra.cached_libelle}`,
    );

    await insert_moderation(db, {
      organization_id: aldp.id,
      sp_name: "DORA",
      type: "big_organization_join",
      user_id: pierre_bon.id,
    });
    consola.verbose(
      `🌱 INSERT ${pierre_bon.family_name} wants to join  ${aldp.cached_libelle}`,
    );

    await insert_moderation(db, {
      comment: [
        "1687445474000 moderateur@beta.gouv.fr | Validé par moderateur@beta.gouv.fr",
      ].join("\n"),
      moderated_at: "2023-06-22T16:34:34+02:00",
      moderated_by: "moderateur@beta.gouv.fr",
      organization_id: dengi.id,
      sp_name: "Resana",
      status: "accepted",
      ticket_id: "session_richard_dengi_accepted",
      type: MODERATION_TYPES.enum.organization_join_block,
      user_id: richard_bon.id,
    });
    consola.verbose(
      `🌱 INSERT ${richard_bon.given_name} wants to join ${dengi.cached_nom_complet}`,
    );

    await insert_moderation(db, {
      organization_id: dengi.id,
      sp_name: "Resana",
      status: "pending",
      ticket_id: "session_richard_dengi",
      type: MODERATION_TYPES.enum.organization_join_block,
      user_id: richard_bon.id,
    });
    consola.verbose(
      `🌱 INSERT ${richard_bon.given_name} wants to join ${dengi.cached_nom_complet} again...`,
    );

    await insert_moderation(db, {
      organization_id: bosch_france,
      sp_name: "RDV Service Public",
      status: "pending",
      ticket_id: "session_marie_bosch_france",
      type: MODERATION_TYPES.enum.non_verified_domain,
      user_id: marie_bon,
    });
    consola.verbose(
      `🌱 INSERT ${marie_bon} wants to join ${bosch_france} again...`,
    );

    await insert_moderation(db, {
      comment: [
        '1687430000000 support@example.com | Rejeté par support@example.com | Raison : "Documents manquants"',
        "1687438000000 admin@example.com | Réouverte par admin@example.com",
        "1687445474000 moderateur@beta.gouv.fr | Validé par moderateur@beta.gouv.fr",
      ].join("\n"),
      created_at: "2011-11-12T12:11:12+02:00",
      moderated_at: "2023-06-22T16:34:34+02:00",
      moderated_by: "moderateur@beta.gouv.fr",
      organization_id: bosch_rexroth,
      sp_name: "Portail RSE",
      status: "accepted",
      ticket_id: "session_marie_bosch_rexroth",
      type: MODERATION_TYPES.enum.non_verified_domain,
      user_id: marie_bon,
    });
    consola.verbose(
      `🌱 INSERT ${marie_bon} wants to join ${bosch_rexroth} again...`,
    );

    await insert_users_organizations(db, {
      organization_id: yes_we_hack,
      user_id: raphael.id,
      verification_type: "domain_not_verified_yet",
    });
    consola.verbose(
      `🌱 INSERT ${raphael.given_name} join yes_we_hack (id: ${yes_we_hack})`,
    );

    await insert_users_organizations(db, {
      organization_id: yes_we_hack,
      user_id: jean_yeshack.id,
      verification_type: "domain_not_verified_yet",
    });
    consola.verbose(
      `🌱 INSERT ${jean_yeshack.given_name} join yes_we_hack (id: ${yes_we_hack})`,
    );

    await insert_moderation(db, {
      created_at: "2011-11-13T12:11:12+02:00",
      organization_id: yes_we_hack,
      status: "pending",
      ticket_id: "session_raphael_yes_we_hack",
      type: MODERATION_TYPES.enum.non_verified_domain,
      user_id: raphael.id,
    });
    consola.verbose(
      `🌱 INSERT ${raphael.given_name} wants to join yes_we_hack (already linked)...`,
    );
    await insert_moderation(db, {
      comment:
        '1687445474000 moderateur@beta.gouv.fr | Rejeté par moderateur@beta.gouv.fr | Raison : "Domaine non autorisé"',
      moderated_at: "2023-06-22T16:34:34+02:00",
      moderated_by: "admin@beta.gouv.fr",
      organization_id: dinum.id,
      sp_name: "MonAideCyber",
      status: "rejected",
      ticket_id: "session_raphael_alpha_dinum_rejected",
      type: MODERATION_TYPES.enum.non_verified_domain,
      user_id: raphael_alpha.id,
    });
    consola.verbose(
      `🌱 INSERT ${raphael_alpha.given_name} wants to join ${dinum.cached_nom_complet} again...`,
    );
    await insert_moderation(db, {
      comment: [
        '1687445474000 moderateur@beta.gouv.fr | Rejeté par moderateur@beta.gouv.fr | Raison : "Domaine non autorisé"',
        "1687460000000 moderateur@beta.gouv.fr | Réouverte par moderateur@beta.gouv.fr",
      ].join("\n"),
      created_at: "2011-11-14T12:11:12+02:00",
      moderated_at: "2023-06-22T16:34:34+02:00",
      moderated_by: "moderateur@beta.gouv.fr",
      organization_id: dinum.id,
      status: "reopened",
      ticket_id: "session_raphael_alpha_dinum_reopened",
      type: MODERATION_TYPES.enum.non_verified_domain,
      user_id: raphael_alpha.id,
    });
    consola.verbose(
      `🌱 INSERT ${raphael_alpha.given_name} moderation reopened for ${dinum.cached_nom_complet}`,
    );

    await insert_1Password_authenticator(db, raphael_alpha.id);
    consola.verbose(
      `🌱 INSERT ${raphael_alpha.given_name} OnePassword setup...`,
    );
    await insert_nordPass_authenticator(db, raphael_alpha.id);
    consola.verbose(`🌱 INSERT ${raphael_alpha.given_name} NordPass setup...`);

    //

    const annuaire_entreprises = await insert_annuaire_entreprises(db);
    consola.verbose(
      `🌱 INSERT oidc_client ${annuaire_entreprises.client_name}`,
    );
    const tchap = await insert_tchap(db);
    consola.verbose(`🌱 INSERT oidc_client ${tchap.client_name}`);
    const resana = await insert_resana(db);
    consola.verbose(`🌱 INSERT oidc_client ${resana.client_name}`);

    await insert_raphael_oidc_connections(db, {
      oidc_client_id: annuaire_entreprises.id,
      organization_id: dinum.id,
      user_id: raphael.id,
    });
    consola.verbose(
      `🌱 INSERT ${raphael.given_name} connection history (${annuaire_entreprises.client_name})`,
    );

    await insert_jean_bon_oidc_connections(db, {
      dinum_id: dinum.id,
      resana_id: resana.id,
      tchap_id: tchap.id,
      user_id: jean_bon.id,
    });
    consola.verbose(
      `🌱 INSERT ${jean_bon.given_name} connection history (${tchap.client_name}, ${resana.client_name})`,
    );

    await insert_franceconnect_userinfo(db, {
      birthcountry: "99100",
      birthdate: "1985-03-15T00:00:00+01:00",
      birthplace: "75056",
      created_at: "2023-01-15T10:30:00+01:00",
      family_name: "Dubigny",
      gender: "male",
      given_name: "Raphael",
      preferred_username: "rdubigny",
      sub: "fc-sub-raphael-alpha-1234567890abcdef",
      updated_at: "2023-06-22T16:34:34+02:00",
      user_id: raphael_alpha.id,
    });
    consola.verbose(
      `🌱 INSERT ${raphael_alpha.given_name} FranceConnect data...`,
    );

    const activities_count = await insert_activities(db, {
      abracadabra_id: abracadabra.id,
      bosch_france_id: bosch_france,
      bosch_rexroth_id: bosch_rexroth,
      dengi_id: dengi.id,
      dinum_id: dinum.id,
      jean_bon_dinum_moderation_id,
      jean_bon_id: jean_bon.id,
      marie_bon_id: marie_bon,
      raphael_alpha_id: raphael_alpha.id,
      raphael_id: raphael.id,
    });
    consola.verbose(`🌱 INSERT ${activities_count} activities`);
  } catch (err) {
    console.error("Something went wrong...");
    console.error(err);
  }
}

//

function insert_moderation(
  db: IdentiteProconnectPgDatabase,
  insert_moderation: typeof schema.moderations.$inferInsert,
) {
  return db
    .insert(schema.moderations)
    .values(insert_moderation)
    .returning({ id: schema.moderations.id });
}

function insert_franceconnect_userinfo(
  db: IdentiteProconnectPgDatabase,
  insert_franceconnect: typeof schema.franceconnect_userinfo.$inferInsert,
) {
  return db.insert(schema.franceconnect_userinfo).values(insert_franceconnect);
}

function insert_users_organizations(
  db: IdentiteProconnectPgDatabase,
  insert_users_organizations: typeof schema.users_organizations.$inferInsert,
) {
  return db
    .insert(schema.users_organizations)
    .values(insert_users_organizations);
}
