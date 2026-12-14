import { ORGANISATION_EVENTS } from "#src/lib/organizations";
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

function render_selection({
  cause_activity_id = null,
}: { cause_activity_id?: number | null } = {}) {
  const { container } = render(
    <SirenSelection
      cause_activity_id={cause_activity_id}
      domain="unicorn.xyz"
      organizations={organizations}
      siren="123456789"
    />,
  );
  const row = (label: string) =>
    container.querySelector(
      `tr[aria-label^="${label} ("]`,
    ) as HTMLTableRowElement;
  return {
    alerts: () => container.querySelectorAll('[role="alert"]'),
    box: (label: string) =>
      container.querySelector(
        `input[aria-label^="Inclure ${label} ("]`,
      ) as HTMLInputElement,
    mark: (label: string) =>
      row(label)
        .querySelector('[role="img"], [role="status"]')
        ?.getAttribute("aria-label") ?? null,
    row,
    submit: () =>
      [...container.querySelectorAll("button")].find(({ textContent }) =>
        textContent?.startsWith("Vérifier"),
      ) as HTMLButtonElement,
    text: () => container.textContent?.replace(/\s+/g, " ") ?? "",
  };
}

function record_events() {
  const events: string[] = [];
  for (const type of [
    ORGANISATION_EVENTS.enum.DOMAIN_UPDATED,
    ORGANISATION_EVENTS.enum.MEMBERS_UPDATED,
  ])
    document.body.addEventListener(type, () => events.push(type));
  return events;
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

test("a confirmed submit PUTs one organization at a time, showing which runs, which waits and which is added", async () => {
  const first = Promise.withResolvers<Response>();
  const second = Promise.withResolvers<Response>();
  const fetch = spyOn(globalThis, "fetch")
    .mockReturnValueOnce(first.promise)
    .mockReturnValueOnce(second.promise);
  spyOn(window, "confirm").mockReturnValue(true);
  const events = record_events();
  const { box, mark, row, submit } = render_selection({
    cause_activity_id: 42,
  });

  fireEvent.click(submit());

  await waitFor(() => expect(mark("annexe")).toBe("Ajout en cours"));
  expect({
    annexe_bis_disabled: box("annexe-bis").disabled,
    annexe_bis_queued: row("annexe-bis").textContent?.includes("en attente"),
    events,
    fetch_calls: fetch.mock.calls.length,
    submit_disabled: submit().disabled,
  }).toEqual({
    annexe_bis_disabled: true,
    annexe_bis_queued: true,
    events: [],
    fetch_calls: 1,
    submit_disabled: true,
  });

  first.resolve(new Response(null, { status: 200 }));
  await waitFor(() => expect(mark("annexe-bis")).toBe("Ajout en cours"));
  second.resolve(new Response(null, { status: 200 }));
  await waitFor(() => expect(mark("annexe-bis")).toBe("Domaine ajouté"));

  expect({
    annexe_disabled: box("annexe").disabled,
    events,
    marks: [mark("annexe"), mark("annexe-bis")],
    requests: fetch.mock.calls.map(([url, init]) => ({
      body: String(init?.body),
      url,
    })),
  }).toEqual({
    annexe_disabled: true,
    events: ["DOMAIN_UPDATED", "MEMBERS_UPDATED"],
    marks: ["Domaine ajouté", "Domaine ajouté"],
    requests: [
      {
        body: "cause_activity_id=42&domain=unicorn.xyz",
        url: "/organizations/2/domains",
      },
      {
        body: "cause_activity_id=42&domain=unicorn.xyz",
        url: "/organizations/4/domains",
      },
    ],
  });
});

test("a failed PUT shows its message under its organization, lets the next one run, and is retried alone", async () => {
  const fetch = spyOn(globalThis, "fetch")
    .mockResolvedValueOnce(new Response("boom", { status: 400 }))
    .mockResolvedValueOnce(new Response(null, { status: 200 }));
  spyOn(window, "confirm").mockReturnValue(true);
  const events = record_events();
  const { alerts, box, mark, row, submit } = render_selection();

  fireEvent.click(submit());

  await waitFor(() => expect(mark("annexe-bis")).toBe("Domaine ajouté"));
  const failure = row("annexe").nextElementSibling;
  const retry = failure?.querySelector("button") as HTMLButtonElement;
  expect({
    alert: failure?.querySelector('[role="alert"]')?.textContent,
    annexe_disabled: box("annexe").disabled,
    events,
    retry: { disabled: retry.disabled, text: retry.textContent },
  }).toEqual({
    alert: expect.stringContaining("boom"),
    annexe_disabled: true,
    events: ["DOMAIN_UPDATED", "MEMBERS_UPDATED"],
    retry: { disabled: false, text: "Réessayer" },
  });

  fetch.mockResolvedValueOnce(new Response(null, { status: 200 }));
  fireEvent.click(retry);

  await waitFor(() => expect(mark("annexe")).toBe("Domaine ajouté"));
  expect({
    alerts: alerts().length,
    events,
    urls: fetch.mock.calls.map(([url]) => url),
  }).toEqual({
    alerts: 0,
    events: [
      "DOMAIN_UPDATED",
      "MEMBERS_UPDATED",
      "DOMAIN_UPDATED",
      "MEMBERS_UPDATED",
    ],
    urls: [
      "/organizations/2/domains",
      "/organizations/4/domains",
      "/organizations/2/domains",
    ],
  });
});
