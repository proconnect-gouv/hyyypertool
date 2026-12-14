import { empty_databases, start_app, stop_app } from "#src/testing";
import { hyyyper_pglite } from "@~/hyyyperbase/testing";
import { insert_moderateur } from "@~/hyyyperbase/testing/users";
import { schema } from "@~/identite-proconnect/database";
import { insert_database } from "@~/identite-proconnect/database/seed/insert";
import { pg } from "@~/identite-proconnect/database/testing";
import { afterAll, beforeAll } from "bun:test";
import { Scenario } from "buncept";
import { eq } from "drizzle-orm";

//

beforeAll(start_app);
beforeAll(async () => {
  await empty_databases();
  await insert_database(pg);
  await insert_moderateur(hyyyper_pglite);
});
afterAll(stop_app);

//

Scenario(
  "Le modérateur voit qui a autorisé, refusé puis supprimé le domaine anct.gouv.fr",
  ({ I }) => {
    I.amOnPage("/organizations/domains");
    I.click({
      role: "link",
      name: "Domaine non vérifié anct.gouv.fr pour Agence nationale de la cohesion des territoires (ANCT)",
    });
    I.see("« Agence nationale de la cohesion des territoires (ANCT) »");

    I.click("🕓 Historique des domaines");
    I.see("Aucun historique.");

    I.click("Menu");
    I.click("✅ Domaine autorisé");
    I.within("~Activité domain.verified", () => {
      I.see("moderateur@beta.gouv.fr");
      I.see("Domaine anct.gouv.fr vérifié (verified)");
      I.see(
        "jean@anct.gouv.fr : Membre promu (domain_not_verified_yet → domain)",
      );
      I.dontSee("rdubigny@beta.gouv.fr");
    });

    I.click("Menu");
    I.click("🚫 Domaine refusé");
    I.within("~Activité domain.refused", () => {
      I.see("moderateur@beta.gouv.fr");
      I.see("Domaine anct.gouv.fr refusé");
    });
    I.seeElement("~Activité domain.verified");

    I.click("Menu");
    I.click("🗑️ Supprimer");
    I.within({ role: "dialog" }, () => {
      I.see(
        "Êtes-vous sûr de vouloir supprimer le domaine « anct.gouv.fr » de l'organisation « Agence nationale de la cohesion des territoires (ANCT) » ?",
      );
      I.click("Confirmer");
    });
    I.within("~Activité domain.removed", () => {
      I.see("moderateur@beta.gouv.fr");
      I.see("Domaine anct.gouv.fr supprimé (refused)");
    });
    I.seeElement("~Activité domain.refused");
  },
);

Scenario(
  "Le modérateur voit d'où vient conseil-etat.fr étendu à la Cour nationale du droit d'asile",
  ({ I }) => {
    beforeAll(async () => {
      const domains = await pg
        .select({
          email_domain_id: schema.email_domains.id,
          organization_id: schema.organizations.id,
          siret: schema.organizations.siret,
        })
        .from(schema.email_domains)
        .innerJoin(
          schema.organizations,
          eq(schema.organizations.id, schema.email_domains.organization_id),
        )
        .where(eq(schema.email_domains.domain, "conseil-etat.fr"));
      const siege = domains.find(({ siret }) => siret === "11000027000014");
      const cnda = domains.find(({ siret }) => siret === "11000027000048");
      if (!siege || !cnda) throw new Error("Conseil d'Etat seed missing");
      const verified = (
        { email_domain_id, organization_id }: typeof siege,
        created_at: string,
      ) => ({
        action: "domain.verified",
        actor_ref: "oidc-sub-moderateur",
        actor_type: "moderator",
        app: "hyyypertool",
        context: {
          inputs: { domain: "conseil-etat.fr", verification_type: "verified" },
          outcome: { email_domain_id, replaced_verification_types: [] },
        },
        created_at,
        organization_id,
      });
      const [origin] = await pg
        .insert(schema.activity_logs)
        .values(verified(siege, "2024-02-01T09:00:00+01:00"))
        .returning({ id: schema.activity_logs.id });
      await pg.insert(schema.activity_logs).values({
        ...verified(cnda, "2024-02-01T09:01:00+01:00"),
        cause_activity_id: origin?.id,
      });
    });

    I.amOnPage("/organizations");
    I.click({
      css: `a[aria-label="Organisation Conseil d'Etat (11000027000014)"]`,
    });
    I.click("🕓 Historique des domaines");
    I.within("~Activité domain.verified", () => {
      I.see(
        "Cour nationale du droit d'asile (11000027000048) : Domaine conseil-etat.fr vérifié (verified)",
      );
    });

    I.click("3 autres établissements dans ProConnect");
    I.click({
      css: `a[aria-label="Organisation Cour nationale du droit d'asile (11000027000048)"]`,
    });
    I.see("« Cour nationale du droit d'asile »");
    I.click("🕓 Historique des domaines");
    I.within("~Activité domain.verified", () => {
      I.see(
        "↳ Suite à : Domaine conseil-etat.fr vérifié (verified) sur Conseil d'Etat (11000027000014) par moderateur@beta.gouv.fr",
      );
    });
  },
);
