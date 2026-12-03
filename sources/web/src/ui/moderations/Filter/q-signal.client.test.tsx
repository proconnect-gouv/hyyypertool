/* @jsxImportSource preact */
import { GlobalRegistrator } from "@happy-dom/global-registrator";
import {
  afterAll,
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  test,
} from "bun:test";
import {
  dispatch_change,
  parsed,
  search_for,
  text,
  update_q,
} from "./q-signal.client";

//

beforeAll(() => {
  GlobalRegistrator.register();
});

beforeEach(() => {
  text.value = "";
  // Create a #q element for dispatch_change to target
  const input = document.createElement("input");
  input.id = "q";
  document.body.appendChild(input);
});

afterEach(() => {
  document.body.innerHTML = "";
});

afterAll(() => {
  GlobalRegistrator.unregister();
});

//

describe("parsed", () => {
  test("recomputes when text changes", () => {
    text.value = "siret:12345";
    text.value = "email:test@test.com";
    expect(parsed.value).toEqual([
      {
        key: "email",
        kind: "qualifier",
        negated: false,
        value: "test@test.com",
      },
    ]);
  });
});

describe("update_q with search_for", () => {
  test("replaces the email, drops status and type filters, keeps the rest", () => {
    text.value =
      "is:pending -type:non_verified_domain email:old service:App1 sort:id-asc";

    update_q((terms) => search_for(terms, { key: "email", value: "new" }));

    expect(text.value).toBe("service:App1 sort:id-asc email:new");
  });

  test("an empty value removes the qualifier", () => {
    text.value = "email:old@test.com siret:456";

    update_q((terms) => search_for(terms, { key: "email", value: "" }));

    expect(text.value).toBe("siret:456");
  });
});

describe("dispatch_change", () => {
  test("dispatches change event on #q element", () => {
    let fired = false;
    document.getElementById("q")!.addEventListener("change", () => {
      fired = true;
    });

    dispatch_change();
    expect(fired).toBe(true);
  });

  test("does not throw when #q is missing", () => {
    document.body.innerHTML = "";
    expect(() => dispatch_change()).not.toThrow();
  });
});
