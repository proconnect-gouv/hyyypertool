/* @jsxImportSource preact */
import { GlobalRegistrator } from "@happy-dom/global-registrator";
import { cleanup, fireEvent, render } from "@testing-library/preact";
import {
  afterAll,
  afterEach,
  beforeAll,
  beforeEach,
  expect,
  test,
} from "bun:test";
import { FreeEmailCheckbox } from "./free-email-checkbox.client";
import { text } from "./q-signal.client";

//

beforeAll(() => {
  GlobalRegistrator.register();
});

beforeEach(() => {
  text.value = "";
  const input = document.createElement("input");
  input.id = "q";
  document.body.appendChild(input);
});

afterEach(() => {
  cleanup();
  document.body.innerHTML = "";
});

afterAll(() => {
  GlobalRegistrator.unregister();
});

//

test("replaces domain:free with -domain:free when toggled on", () => {
  text.value = "is:pending domain:free";
  const { container } = render(<FreeEmailCheckbox />);
  const checkbox = container.querySelector(
    "input[type='checkbox']",
  ) as HTMLInputElement;

  fireEvent.change(checkbox, { target: { checked: true } });
  expect(text.value).toBe("is:pending -domain:free");
});
