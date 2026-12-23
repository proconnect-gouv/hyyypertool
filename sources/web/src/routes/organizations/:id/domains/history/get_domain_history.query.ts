//

import { label_actors } from "#src/lib/activities";
import { get_siren_organization_ids } from "#src/queries/organizations";
import type { HyyyperPgDatabase } from "@~/hyyyperbase";
import {
  schema,
  type IdentiteProconnectPgDatabase,
} from "@~/identite-proconnect/database";
import { and, asc, eq, inArray } from "drizzle-orm";

//

export async function get_domain_history(
  {
    hyyyper_pg,
    pg,
  }: { hyyyper_pg: HyyyperPgDatabase; pg: IdentiteProconnectPgDatabase },
  { organization_id }: { organization_id: number },
) {
  const activities = await pg.query.activity_logs.findMany({
    columns: {
      action: true,
      actor_ref: true,
      actor_type: true,
      app: true,
      cause_activity_id: true,
      context: true,
      created_at: true,
      id: true,
    },
    orderBy: (table, { desc }) => [desc(table.created_at), desc(table.id)],
    where: (table, { and, eq, like }) =>
      and(
        eq(table.organization_id, organization_id),
        like(table.action, "domain.%"),
      ),
  });
  if (activities.length === 0) return [];

  const organization = await pg.query.organizations.findFirst({
    columns: { siret: true },
    where: (table, { eq }) => eq(table.id, organization_id),
  });
  const siren_organization_ids = [
    organization_id,
    ...(organization
      ? await get_siren_organization_ids(pg, organization.siret.substring(0, 9))
      : []),
  ];

  const activity_ids = activities.map(({ id }) => id);
  const consequences = await pg
    .select({
      action: schema.activity_logs.action,
      cause_activity_id: schema.activity_logs.cause_activity_id,
      context: schema.activity_logs.context,
      id: schema.activity_logs.id,
      organization: {
        cached_libelle: schema.organizations.cached_libelle,
        id: schema.activity_logs.organization_id,
        siret: schema.organizations.siret,
      },
      user_email: schema.users.email,
      user_id: schema.activity_logs.user_id,
    })
    .from(schema.activity_logs)
    .leftJoin(schema.users, eq(schema.users.id, schema.activity_logs.user_id))
    .leftJoin(
      schema.organizations,
      eq(schema.organizations.id, schema.activity_logs.organization_id),
    )
    .where(
      and(
        // organization_id first: served by (organization_id, created_at)
        inArray(schema.activity_logs.organization_id, siren_organization_ids),
        inArray(schema.activity_logs.cause_activity_id, activity_ids),
      ),
    )
    .orderBy(asc(schema.activity_logs.id));

  const cause_activity_ids = activities
    .map(({ cause_activity_id }) => cause_activity_id)
    .filter((id) => id !== null);
  const origins =
    cause_activity_ids.length === 0
      ? []
      : await pg
          .select({
            action: schema.activity_logs.action,
            actor_ref: schema.activity_logs.actor_ref,
            actor_type: schema.activity_logs.actor_type,
            app: schema.activity_logs.app,
            context: schema.activity_logs.context,
            id: schema.activity_logs.id,
            organization: {
              cached_libelle: schema.organizations.cached_libelle,
              id: schema.activity_logs.organization_id,
              siret: schema.organizations.siret,
            },
          })
          .from(schema.activity_logs)
          .leftJoin(
            schema.organizations,
            eq(schema.organizations.id, schema.activity_logs.organization_id),
          )
          .where(inArray(schema.activity_logs.id, cause_activity_ids));

  const actor_label = await label_actors({ hyyyper_pg, pg }, [
    ...activities,
    ...origins,
  ]);

  function origin_of(cause_activity_id: number | null) {
    const origin = origins.find(({ id }) => id === cause_activity_id);
    if (origin === undefined) return null;
    return {
      action: origin.action,
      actor: actor_label(origin),
      context: origin.context,
      organization: organization_label(origin.organization),
    };
  }

  function consequences_of(activity_id: number) {
    return consequences
      .filter(({ cause_activity_id }) => cause_activity_id === activity_id)
      .map(({ action, context, id, organization, user_email, user_id }) => ({
        action,
        context,
        id,
        target:
          user_id === null
            ? organization_label(organization)
            : (user_email ?? `utilisateur #${user_id}`),
      }));
  }

  return activities.map(
    ({ actor_ref, actor_type, app, cause_activity_id, id, ...activity }) => ({
      ...activity,
      actor: actor_label({ actor_ref, actor_type, app }),
      consequences: consequences_of(id),
      id,
      origin: origin_of(cause_activity_id),
    }),
  );
}

function organization_label({
  cached_libelle,
  id,
  siret,
}: {
  cached_libelle: string | null;
  id: number | null;
  siret: string | null;
}) {
  if (siret === null) return `organisation #${id}`;
  return `${cached_libelle ?? "organisation"} (${siret})`;
}
