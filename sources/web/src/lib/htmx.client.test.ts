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

function notification_for(event: CustomEvent) {
  let notification: unknown;
  const listener = (event: Event) => {
    notification = (event as CustomEvent).detail;
  };
  window.addEventListener("notify", listener);
  document.body.dispatchEvent(event);
  window.removeEventListener("notify", listener);
  return notification;
}

function response_error(response: {
  content_type: string;
  status: number;
  text: string;
}) {
  return new CustomEvent("htmx:response:error", {
    detail: {
      ctx: {
        response: {
          headers: new Headers({ "content-type": response.content_type }),
          status: response.status,
        },
        text: response.text,
      },
    },
  });
}

function request_error({ reason }: { reason?: string }) {
  const controller = new AbortController();
  if (reason) controller.abort(reason);
  return new CustomEvent("htmx:error", {
    detail: { ctx: { request: { signal: controller.signal } } },
  });
}

//

test("shows a plain text error as the notification message", () => {
  expect(
    notification_for(
      response_error({
        content_type: "text/plain; charset=UTF-8",
        status: 404,
        text: "L'utilisateur n'a pas de données FranceConnect.",
      }),
    ),
  ).toEqual({
    detail: undefined,
    message: "L'utilisateur n'a pas de données FranceConnect.",
    title: "Erreur de requête",
    variant: "danger",
  });
});

test("keeps an html page out of the notification", () => {
  expect(
    notification_for(
      response_error({
        content_type: "text/html; charset=UTF-8",
        status: 404,
        text: "<!DOCTYPE html><html><body>Oups</body></html>",
      }),
    ),
  ).toEqual({
    detail: undefined,
    message: "La requête a échoué (404)",
    title: "Erreur de requête",
    variant: "danger",
  });
});

test("tells a timeout from a lost connection", () => {
  expect({
    network: notification_for(request_error({})),
    timeout: notification_for(request_error({ reason: "timeout" })),
  }).toEqual({
    network: {
      detail: undefined,
      message: "Impossible de contacter le serveur. Vérifiez votre connexion.",
      title: "Erreur de connexion",
      variant: "danger",
    },
    timeout: {
      detail: undefined,
      message: "La requête a pris trop de temps.",
      title: "Délai d'attente dépassé",
      variant: "warning",
    },
  });
});

function confirm_request(question: string) {
  const dropRequest = mock();
  const issueRequest = mock();
  const event = new CustomEvent("htmx:confirm", {
    cancelable: true,
    detail: { ctx: { confirm: question }, dropRequest, issueRequest },
  });
  document.body.dispatchEvent(event);
  return { dropRequest, event, issueRequest };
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
  }).toEqual({ calls: [[]], dialogs: 0 });
});

test("drops the request when the moderator cancels", async () => {
  const { dropRequest, issueRequest } = confirm_request(
    "Désactiver ce membre ?",
  );

  click_in_dialog("Annuler");
  await Promise.resolve();

  expect({
    dialogs: document.querySelectorAll("dialog").length,
    dropped: dropRequest.mock.calls.length,
    issued: issueRequest.mock.calls.length,
  }).toEqual({ dialogs: 0, dropped: 1, issued: 0 });
});
