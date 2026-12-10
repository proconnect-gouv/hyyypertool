import { cleanup, render } from "#src/testing/island";
import { GlobalRegistrator } from "@happy-dom/global-registrator";
import { fireEvent } from "@testing-library/dom";
import {
  afterAll,
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  test,
} from "bun:test";
import { HideTypeCheckbox } from "./hide-type-checkbox.client";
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

describe("HideTypeCheckbox — non_verified_domain", () => {
  test("checked (visible) by default", () => {
    const { container } = render(
      <HideTypeCheckbox
        label="🔓 Non vérifié"
        qualifier="non_verified_domain"
      />,
    );
    const checkbox = container.querySelector(
      "input[type='checkbox']",
    ) as HTMLInputElement;
    expect(checkbox.checked).toBe(true);
  });

  test("unchecked (hidden) when q has -type:non_verified_domain", () => {
    text.value = "-type:non_verified_domain";
    const { container } = render(
      <HideTypeCheckbox
        label="🔓 Non vérifié"
        qualifier="non_verified_domain"
      />,
    );
    const checkbox = container.querySelector(
      "input[type='checkbox']",
    ) as HTMLInputElement;
    expect(checkbox.checked).toBe(false);
  });

  test("adds token to q when hidden", () => {
    const { container } = render(
      <HideTypeCheckbox
        label="🔓 Non vérifié"
        qualifier="non_verified_domain"
      />,
    );
    const checkbox = container.querySelector(
      "input[type='checkbox']",
    ) as HTMLInputElement;

    fireEvent.input(checkbox, { target: { checked: false } });
    expect(text.value).toContain("-type:non_verified_domain");
  });

  test("removes token from q when shown", () => {
    text.value = "-type:non_verified_domain";
    const { container } = render(
      <HideTypeCheckbox
        label="🔓 Non vérifié"
        qualifier="non_verified_domain"
      />,
    );
    const checkbox = container.querySelector(
      "input[type='checkbox']",
    ) as HTMLInputElement;

    fireEvent.input(checkbox, { target: { checked: true } });
    expect(text.value).not.toContain("-type:non_verified_domain");
  });
});

describe("HideTypeCheckbox — organization_join_block", () => {
  test("unchecked (hidden) when q has -type:organization_join_block", () => {
    text.value = "-type:organization_join_block";
    const { container } = render(
      <HideTypeCheckbox
        label="🕵️ A traiter"
        qualifier="organization_join_block"
      />,
    );
    const checkbox = container.querySelector(
      "input[type='checkbox']",
    ) as HTMLInputElement;
    expect(checkbox.checked).toBe(false);
  });

  test("adds token to q when hidden", () => {
    const { container } = render(
      <HideTypeCheckbox
        label="🕵️ A traiter"
        qualifier="organization_join_block"
      />,
    );
    const checkbox = container.querySelector(
      "input[type='checkbox']",
    ) as HTMLInputElement;

    fireEvent.input(checkbox, { target: { checked: false } });
    expect(text.value).toContain("-type:organization_join_block");
  });

  test("does not affect the other qualifier", () => {
    text.value = "-type:non_verified_domain";
    const { container } = render(
      <HideTypeCheckbox
        label="🕵️ A traiter"
        qualifier="organization_join_block"
      />,
    );
    const checkbox = container.querySelector(
      "input[type='checkbox']",
    ) as HTMLInputElement;

    fireEvent.input(checkbox, { target: { checked: false } });
    expect(text.value).toContain("-type:non_verified_domain");
    expect(text.value).toContain("-type:organization_join_block");
  });
});
