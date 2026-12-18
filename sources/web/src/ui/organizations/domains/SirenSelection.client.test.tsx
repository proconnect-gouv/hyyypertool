import { cleanup, flush, render } from "#src/testing/island";
import { GlobalRegistrator } from "@happy-dom/global-registrator";
import { fireEvent, waitFor } from "@testing-library/dom";
import {
  afterAll,
  afterEach,
  beforeAll,
  expect,
  mock,
  spyOn,
  test,
} from "bun:test";
import { SirenSelection } from "./SirenSelection.client";

//

beforeAll(() => {
  GlobalRegistrator.register();
});

afterEach(() => {
  cleanup();
  mock.restore();
});

afterAll(() => {
  GlobalRegistrator.unregister();
});

//

const organization = {
  eligible: true,
  is_origin: false,
  promoted_members_count: 0,
  state: "active",
  status: "absent",
};

const organizations = [
  {
    ...organization,
    eligible: false,
    id: 1,
    is_origin: true,
    label: "siege",
    siret: "12345678900001",
  },
  {
    ...organization,
    id: 2,
    label: "annexe",
    promoted_members_count: 1,
    siret: "12345678900002",
  },
  {
    ...organization,
    eligible: false,
    id: 3,
    label: "annexe-verifiee",
    siret: "12345678900003",
    status: "déjà vérifié",
  },
  {
    ...organization,
    id: 4,
    label: "annexe-bis",
    promoted_members_count: 2,
    siret: "12345678900004",
  },
];

function render_selection() {
  const { container } = render(
    <SirenSelection
      domain="unicorn.xyz"
      organizations={organizations}
      siren="123456789"
    />,
  );
  return {
    box: (label: string) =>
      container.querySelector(
        `input[aria-label^="Inclure ${label} ("]`,
      ) as HTMLInputElement,
    submit: () =>
      container.querySelector("button[type=button]") as HTMLButtonElement,
    text: () => container.textContent?.replace(/\s+/g, " ") ?? "",
  };
}

function stub_fetch() {
  return spyOn(globalThis, "fetch").mockResolvedValue(
    new Response(null, { status: 200 }),
  );
}

//

test("checks every eligible organization and sums their promoted members", () => {
  const { box, submit, text } = render_selection();

  expect(
    ["siege", "annexe", "annexe-verifiee", "annexe-bis"].map((label) => ({
      checked: box(label).checked,
      disabled: box(label).disabled,
      label,
    })),
  ).toEqual([
    { checked: false, disabled: true, label: "siege" },
    { checked: true, disabled: false, label: "annexe" },
    { checked: false, disabled: true, label: "annexe-verifiee" },
    { checked: true, disabled: false, label: "annexe-bis" },
  ]);
  expect(text()).toContain("3 membres promus dans 2 organisations");
  expect(submit().textContent).toBe("Vérifier unicorn.xyz sur 2 organisations");
  expect(submit().disabled).toBe(false);
});

test("unticking updates the summary and disables the button once empty", async () => {
  const { box, submit, text } = render_selection();

  fireEvent.click(box("annexe-bis"));
  await flush();

  expect(text()).toContain("1 membre promu dans 1 organisation");
  expect(submit().textContent).toBe("Vérifier unicorn.xyz sur 1 organisation");

  fireEvent.click(box("annexe"));
  await flush();

  expect(text()).toContain("0 membre promu dans 0 organisation");
  expect(submit().disabled).toBe(true);
});

test("a cancelled confirm sends nothing", async () => {
  const fetch = stub_fetch();
  const confirm = spyOn(window, "confirm").mockReturnValue(false);
  const { submit } = render_selection();

  fireEvent.click(submit());
  await flush();

  expect(confirm).toHaveBeenCalledWith(
    "Ajouter unicorn.xyz comme domaine vérifié et promouvoir 3 membres dans 2 organisations du SIREN 123456789 ?",
  );
  expect(fetch).not.toHaveBeenCalled();
});

test("a confirmed submit skips unticked organizations", async () => {
  const fetch = stub_fetch();
  spyOn(window, "confirm").mockReturnValue(true);
  const { box, submit } = render_selection();

  fireEvent.click(box("annexe-bis"));
  await flush();
  fireEvent.click(submit());

  await waitFor(() => expect(fetch).toHaveBeenCalledTimes(1));
  expect(
    fetch.mock.calls.map(([url, init]) => ({
      body: String(init?.body),
      method: init?.method,
      url,
    })),
  ).toEqual([
    {
      body: "domain=unicorn.xyz",
      method: "PUT",
      url: "/organizations/2/domains",
    },
  ]);
});

test("a confirmed submit PUTs to every checked organization one after the other", async () => {
  const fetch = stub_fetch();
  spyOn(window, "confirm").mockReturnValue(true);
  const { submit } = render_selection();

  fireEvent.click(submit());

  await waitFor(() => expect(fetch).toHaveBeenCalledTimes(2));
  expect(fetch.mock.calls.map(([url]) => url)).toEqual([
    "/organizations/2/domains",
    "/organizations/4/domains",
  ]);
});
