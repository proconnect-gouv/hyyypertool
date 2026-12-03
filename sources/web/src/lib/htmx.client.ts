/**
 * HTMX Event Handlers for Notification System
 *
 * This module sets up event listeners for HTMX errors and dispatches
 * notifications to the Preact NotificationContainer.
 *
 * The NotificationContainer listens for 'notify' custom events on the window.
 */

import { button } from "#src/ui/button";

/**
 * Dispatch a notification event that the Preact NotificationContainer will handle
 */
function dispatchNotification({
  detail,
  variant = "info",
  title,
  message,
}: {
  detail?: string;
  variant?: "info" | "success" | "warning" | "danger";
  title?: string;
  message?: string;
}) {
  window.dispatchEvent(
    new CustomEvent("notify", {
      detail: { detail, variant, title, message },
    }),
  );
}

/**
 * Handle HTMX response errors (4xx, 5xx status codes)
 */
document.body.addEventListener("htmx:responseError", (event) => {
  const customEvent = event as CustomEvent;
  const xhr = customEvent.detail?.xhr as XMLHttpRequest | undefined;
  const status = xhr?.status;
  const responseText = xhr?.responseText;

  let title = "Une erreur est survenue !";
  let message: string | undefined;
  let detail: string | undefined;

  if (status) {
    if (status >= 500) {
      title = "Erreur serveur";
      message = `Le serveur a rencontré une erreur (${status})`;
    } else if (status >= 400) {
      title = "Erreur de requête";
      message = `La requête a échoué (${status})`;
    }
  }

  const content_type = xhr?.getResponseHeader("content-type") ?? "";
  if (responseText && content_type.startsWith("text/plain")) {
    message = responseText;
  } else if (responseText && content_type.startsWith("application/json")) {
    try {
      const parsed = JSON.parse(responseText);
      detail = parsed.error?.message ?? JSON.stringify(parsed, null, 2);
    } catch {
      detail = responseText;
    }
  }

  dispatchNotification({
    detail,
    variant: "danger",
    title,
    message,
  });
});

/**
 * Handle HTMX network/send errors
 */
document.body.addEventListener("htmx:sendError", () => {
  dispatchNotification({
    variant: "danger",
    title: "Erreur de connexion",
    message: "Impossible de contacter le serveur. Vérifiez votre connexion.",
  });
});

/**
 * Handle HTMX timeout errors
 */
document.body.addEventListener("htmx:timeout", () => {
  dispatchNotification({
    variant: "warning",
    title: "Délai d'attente dépassé",
    message: "La requête a pris trop de temps.",
  });
});

/**
 * Keep the reader's place when a swap inside a `[data-keep-scroll]` scroller
 * inserts content above what is on screen (older messages loaded on top).
 */
document.body.addEventListener("htmx:beforeSwap", (event) => {
  const target = (event as CustomEvent).detail?.target as Element | undefined;
  const scroller = target?.closest("[data-keep-scroll]");
  const anchor = target?.parentElement?.querySelector(
    ":scope > [data-keep-scroll-anchor]",
  );
  if (!scroller || !anchor) return;

  const top = anchor.getBoundingClientRect().top;
  document.body.addEventListener(
    "htmx:afterSwap",
    () => {
      scroller.scrollTop += anchor.getBoundingClientRect().top - top;
    },
    { once: true },
  );
});

/**
 * Ask `hx-confirm` questions in a native dialog instead of `window.confirm`
 */
document.body.addEventListener("htmx:confirm", (event) => {
  const { issueRequest, question } = (
    event as CustomEvent<{
      issueRequest: (skip_confirmation: boolean) => void;
      question: string | null;
    }>
  ).detail;
  if (!question) return;

  event.preventDefault();
  confirm_in_dialog(question).then((confirmed) => {
    if (confirmed) issueRequest(true);
  });
});

function confirm_in_dialog(question: string) {
  const dialog = document.createElement("dialog");
  dialog.className =
    "bg-surface text-text-default m-auto max-w-lg p-6 shadow-lg backdrop:bg-black/50";
  dialog.setAttribute("aria-labelledby", "hx-confirm-question");

  const text = document.createElement("p");
  text.id = "hx-confirm-question";
  text.textContent = question;

  const cancel = document.createElement("button");
  cancel.className = button({ type: "secondary" });
  cancel.textContent = "Annuler";
  cancel.type = "button";
  cancel.addEventListener("click", () => dialog.close("cancel"));

  const confirm = document.createElement("button");
  confirm.className = button();
  confirm.textContent = "Confirmer";
  confirm.type = "button";
  confirm.addEventListener("click", () => dialog.close("confirm"));

  const actions = document.createElement("div");
  actions.className = "flex justify-end gap-4";
  actions.append(cancel, confirm);
  dialog.append(text, actions);
  document.body.append(dialog);
  dialog.showModal();
  cancel.focus();

  const { promise, resolve } = Promise.withResolvers<boolean>();
  dialog.addEventListener(
    "close",
    () => {
      resolve(dialog.returnValue === "confirm");
      dialog.remove();
    },
    { once: true },
  );
  return promise;
}
