//

import { describe, expect, test } from "bun:test";
import { parse_q, serialize_q } from "./parse_q";

//

describe("parse_q", () => {
  test("splits qualifiers, exclusions and free text into terms", () => {
    expect(
      parse_q(
        'is:pending -type:non_verified_domain email:"jean dupont" service:"" hello',
      ),
    ).toEqual([
      { key: "is", kind: "qualifier", negated: false, value: "pending" },
      {
        key: "type",
        kind: "qualifier",
        negated: true,
        value: "non_verified_domain",
      },
      { key: "email", kind: "qualifier", negated: false, value: "jean dupont" },
      { key: "service", kind: "qualifier", negated: false, value: "" },
      { kind: "text", raw: "hello" },
    ]);
  });

  test.each([
    "date:2026-02-31",
    "date:hier",
    "domain:gmail.com",
    "foo:bar",
    "is:nimporte",
    "org:private",
    "-sort:created-asc",
    "sort:nimporte",
  ])("keeps %s as free text", (q) => {
    expect(parse_q(q)).toEqual([{ kind: "text", raw: q }]);
  });

  test("an apostrophe inside a word does not open a quote", () => {
    expect(parse_q("d'arc email:o'neil")).toEqual([
      { kind: "text", raw: "d'arc" },
      { key: "email", kind: "qualifier", negated: false, value: "o'neil" },
    ]);
  });

  test("an unclosed quote runs to the end of the query", () => {
    expect(parse_q('email:"jean dupont')).toEqual([
      {
        key: "email",
        kind: "qualifier",
        negated: false,
        value: '"jean dupont',
      },
    ]);
  });
});

describe("serialize_q", () => {
  test.each([
    "is:pending -type:non_verified_domain sort:created-asc",
    'service:App1 -service:"" -service:"Mon App"',
    "is:pending is:accepted -is:rejected",
    "domain:free -domain:free",
    "date:2026-03-14 -date:2026-03-15",
    'email:"jean dupont" "foo bar" d\'arc',
    "org:public by:admin is:nimporte",
  ])("round-trips %s", (q) => {
    expect(serialize_q(parse_q(q))).toBe(q);
  });

  test("normalizes quotes and spacing", () => {
    expect(serialize_q(parse_q("email:'jean dupont'   siret:\"123\""))).toBe(
      'email:"jean dupont" siret:123',
    );
  });

  test("quotes a value holding a double quote with single quotes", () => {
    expect(
      serialize_q([
        { key: "email", kind: "qualifier", negated: false, value: '"a b' },
      ]),
    ).toBe(`email:'"a b'`);
  });
});
