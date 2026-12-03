//

import { expect, test } from "bun:test";
import { search_schema } from "./context";

//

test("SearchSchema > empty object (default q=is:pending -type:non_verified_domain -domain:free org:public sort:created-asc)", () => {
  const { q: search } = search_schema.parse({});

  expect(search).toEqual([
    { key: "is", kind: "qualifier", negated: false, value: "pending" },
    {
      key: "type",
      kind: "qualifier",
      negated: true,
      value: "non_verified_domain",
    },
    { key: "domain", kind: "qualifier", negated: true, value: "free" },
    { key: "org", kind: "qualifier", negated: false, value: "public" },
    { key: "sort", kind: "qualifier", negated: false, value: "created-asc" },
  ]);
});

test("SearchSchema > q with date", () => {
  const { q: search } = search_schema.parse({
    q: "is:pending date:2011-01-11",
  });

  expect(search).toEqual([
    { key: "is", kind: "qualifier", negated: false, value: "pending" },
    { key: "date", kind: "qualifier", negated: false, value: "2011-01-11" },
  ]);
});
