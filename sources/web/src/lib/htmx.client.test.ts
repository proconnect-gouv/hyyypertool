//

import { GlobalRegistrator } from "@happy-dom/global-registrator";
import { afterAll, beforeAll, expect, mock, test } from "bun:test";

//

beforeAll(async () => {
  GlobalRegistrator.register();
  await import("./htmx.client");
});

afterAll(() => {
  GlobalRegistrator.unregister();
});

function notification_for(xhr: {
  content_type: string;
  responseText: string;
  status: number;
}) {
  let notification: unknown;
  const listener = (event: Event) => {
    notification = (event as CustomEvent).detail;
  };
  window.addEventListener("notify", listener);
  document.body.dispatchEvent(
    new CustomEvent("htmx:responseError", {
      detail: {
        xhr: {
          getResponseHeader: () => xhr.content_type,
          responseText: xhr.responseText,
          status: xhr.status,
        },
      },
    }),
  );
  window.removeEventListener("notify", listener);
  return notification;
}

//

test("shows a plain text error as the notification message", () => {
  expect(
    notification_for({
      content_type: "text/plain; charset=UTF-8",
      responseText: "L'utilisateur n'a pas de données FranceConnect.",
      status: 404,
    }),
  ).toEqual({
    detail: undefined,
    message: "L'utilisateur n'a pas de données FranceConnect.",
    title: "Erreur de requête",
    variant: "danger",
  });
});

test("keeps an html page out of the notification", () => {
  expect(
    notification_for({
      content_type: "text/html; charset=UTF-8",
      responseText: "<!DOCTYPE html><html><body>Oups</body></html>",
      status: 404,
    }),
  ).toEqual({
    detail: undefined,
    message: "La requête a échoué (404)",
    title: "Erreur de requête",
    variant: "danger",
  });
});

function confirm_request(question: string | null) {
  const issueRequest = mock();
  const event = new CustomEvent("htmx:confirm", {
    cancelable: true,
    detail: { issueRequest, question },
  });
  document.body.dispatchEvent(event);
  return { event, issueRequest };
}

function click_in_dialog(label: string) {
  [...document.querySelectorAll("dialog button")]
    .find((button) => button.textContent === label)
    ?.dispatchEvent(new Event("click"));
}

test("asks the hx-confirm question in a dialog and sends the request once confirmed", async () => {
  const { event, issueRequest } = confirm_request("Supprimer ce template ?");
  const dialog = document.querySelector("dialog");

  expect({
    open: dialog?.open,
    prevented: event.defaultPrevented,
    question: dialog?.querySelector("p")?.textContent,
  }).toEqual({
    open: true,
    prevented: true,
    question: "Supprimer ce template ?",
  });

  click_in_dialog("Confirmer");
  await Promise.resolve();

  expect({
    calls: issueRequest.mock.calls,
    dialogs: document.querySelectorAll("dialog").length,
  }).toEqual({ calls: [[true]], dialogs: 0 });
});

test("drops the request when the moderator cancels", async () => {
  const { issueRequest } = confirm_request("Désactiver ce membre ?");

  click_in_dialog("Annuler");
  await Promise.resolve();

  expect({
    calls: issueRequest.mock.calls,
    dialogs: document.querySelectorAll("dialog").length,
  }).toEqual({ calls: [], dialogs: 0 });
});

test("lets a request without hx-confirm through untouched", () => {
  const { event, issueRequest } = confirm_request(null);

  expect({
    calls: issueRequest.mock.calls,
    dialogs: document.querySelectorAll("dialog").length,
    prevented: event.defaultPrevented,
  }).toEqual({ calls: [], dialogs: 0, prevented: false });
});
