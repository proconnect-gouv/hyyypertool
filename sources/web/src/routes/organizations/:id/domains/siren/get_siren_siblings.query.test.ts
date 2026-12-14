//

import { schema } from "@~/identite-proconnect/database";
import { migrate, pg } from "@~/identite-proconnect/database/testing";
import { beforeEach, expect, test } from "bun:test";
import { ok } from "node:assert/strict";
import { get_siren_siblings } from "./get_siren_siblings.query";

//

beforeEach(migrate);

//

test("lists the siren's closed organizations last", async () => {
  const [siege] = await pg
    .insert(schema.organizations)
    .values([
      { cached_etat_administratif: "A", siret: "12345678900002" },
      { cached_etat_administratif: "F", siret: "12345678900001" },
      { cached_etat_administratif: "A", siret: "12345678900003" },
    ])
    .returning({ id: schema.organizations.id });
  ok(siege);

  const { organizations } = await get_siren_siblings(pg, {
    domain: "siren.xyz",
    organization_id: siege.id,
  });

  expect(organizations.map(({ siret }) => siret)).toEqual([
    "12345678900002",
    "12345678900003",
    "12345678900001",
  ]);
});
