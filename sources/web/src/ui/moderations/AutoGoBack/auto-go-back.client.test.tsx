import { cleanup, flush, render } from "#src/testing/island";
import { GlobalRegistrator } from "@happy-dom/global-registrator";
import { within } from "@testing-library/dom";
import {
  afterAll,
  afterEach,
  beforeAll,
  expect,
  spyOn,
  test,
  vi,
} from "bun:test";
import { flushSync } from "hono/jsx/dom";
import { AUTO_GO_BACK_EVENT, AutoGoBack } from "./auto-go-back.client";

//

const { advanceTimersByTime, useFakeTimers, useRealTimers } = vi;

beforeAll(() => {
  GlobalRegistrator.register();
});

afterEach(() => {
  cleanup();
  useRealTimers();
});

afterAll(() => {
  GlobalRegistrator.unregister();
});

//

test("goes back 2 seconds after the event", async () => {
  const back = spyOn(history, "back").mockImplementation(() => {});
  const { getByText, queryByText } = within(render(<AutoGoBack />).container);
  await flush();
  useFakeTimers();
  expect(queryByText("Retour immédiat")).toBeNull();

  flushSync(() => {
    document.body.dispatchEvent(new CustomEvent(AUTO_GO_BACK_EVENT));
  });
  getByText("Retour immédiat");

  advanceTimersByTime(1_999);
  expect(back).not.toHaveBeenCalled();
  advanceTimersByTime(1);
  expect(back).toHaveBeenCalledTimes(1);
  back.mockRestore();
});

test("« Annuler » hides the callout and stays on the page", async () => {
  const back = spyOn(history, "back").mockImplementation(() => {});
  const { getByText, queryByText } = within(render(<AutoGoBack />).container);
  await flush();
  useFakeTimers();

  flushSync(() => {
    document.body.dispatchEvent(new CustomEvent(AUTO_GO_BACK_EVENT));
  });
  flushSync(() => {
    getByText("Annuler").click();
  });

  expect(queryByText("Annuler")).toBeNull();
  advanceTimersByTime(2_000);
  expect(back).not.toHaveBeenCalled();
  back.mockRestore();
});
