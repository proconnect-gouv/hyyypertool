//

import { expect, test } from "bun:test";
import { elected_defaults } from "./defaults";
import { hyyyperdate } from "./hyyyperdate";
import { list_hyyyperdays } from "./list_hyyyperdays";
import { load_hyyyperday } from "./load_hyyyperday";

//

test("every entry on disk is a real date that loads its own HyyyperDay", async () => {
  for (const entry of await list_hyyyperdays()) {
    const loaded = await load_hyyyperday(
      hyyyperdate.parse(entry.replaceAll("/", "-")),
    );

    expect(loaded.entry).toBe(entry);
  }
});

test("every elected default is an entry on disk", async () => {
  expect(await list_hyyyperdays()).toEqual(
    expect.arrayContaining([...elected_defaults]),
  );
});
