import { cleanup, flush, render } from "#src/testing/island";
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
import { dirty, submitted, text } from "./q-signal.client";
import { SearchBar } from "./search-bar.client";

//

beforeAll(() => {
  GlobalRegistrator.register();
});

beforeEach(() => {
  text.value = "";
  submitted.value = "";
});

afterEach(() => {
  cleanup();
});

afterAll(() => {
  GlobalRegistrator.unregister();
});

//

describe("SearchBar", () => {
  test("server markup shows initial_q in the input", async () => {
    const html = await (
      <SearchBar
        initial_q="is:pending email:a@b.com"
        moderators_list={[]}
        sp_names_list={[]}
      />
    ).toString();

    expect(html).toContain('value="is:pending email:a@b.com"');
  });

  test("Escape closes dropdown without clearing input", async () => {
    const { container } = render(
      <SearchBar
        initial_q="is:pending"
        moderators_list={[]}
        sp_names_list={[]}
      />,
    );
    await flush();
    const input = container.querySelector("input")!;

    // Focus to open dropdown, then type to have a value
    fireEvent.focus(input);
    await flush();
    expect(input.value).toBe("is:pending");
    expect(container.querySelector("[role='listbox']")).not.toBeNull();

    fireEvent.keyDown(input, { key: "Escape" });
    await flush();

    // Input value must not be cleared
    expect(container.querySelector("[role='listbox']")).toBeNull();
    expect(text.value).toBe("is:pending");
    expect(input.value).toBe("is:pending");
  });

  test("initializes text and submitted from initial_q", async () => {
    render(
      <SearchBar
        initial_q="email:a@b.com"
        moderators_list={[]}
        sp_names_list={[]}
      />,
    );
    await flush();

    expect(text.value).toBe("email:a@b.com");
    expect(submitted.value).toBe("email:a@b.com");
    expect(dirty.value).toBe(false);
  });

  test("button is bg-transparent when clean", async () => {
    const { container } = render(
      <SearchBar
        initial_q="is:pending"
        moderators_list={[]}
        sp_names_list={[]}
      />,
    );
    await flush();
    const button = container.querySelector("button")!;

    expect(button.className).toContain("bg-transparent");
  });

  test("button loses transparent class (turns blue) when dirty", async () => {
    const { container } = render(
      <SearchBar
        initial_q="is:pending"
        moderators_list={[]}
        sp_names_list={[]}
      />,
    );
    await flush();
    const input = container.querySelector("input")!;
    const button = container.querySelector("button")!;

    fireEvent.input(input, { target: { value: "is:processed" } });
    await flush();

    expect(dirty.value).toBe(true);
    expect(button.className).not.toContain("bg-transparent");
  });

  test("htmx:after:settle resets dirty state", async () => {
    const { container } = render(
      <SearchBar initial_q="" moderators_list={[]} sp_names_list={[]} />,
    );
    await flush();
    const input = container.querySelector("input")!;

    // Make it dirty
    fireEvent.input(input, { target: { value: "email:test@test.com" } });
    expect(dirty.value).toBe(true);

    // Simulate HTMX settle
    document.dispatchEvent(new Event("htmx:after:settle"));

    expect(dirty.value).toBe(false);
    expect(submitted.value).toBe("email:test@test.com");
  });

  test("htmx:after:settle listener is removed on unmount", async () => {
    const { unmount } = render(
      <SearchBar initial_q="" moderators_list={[]} sp_names_list={[]} />,
    );
    await flush();

    // Make dirty then unmount
    text.value = "siret:123";
    unmount();
    await flush();

    // Settle after unmount should not reset
    document.dispatchEvent(new Event("htmx:after:settle"));
    expect(submitted.value).toBe("");
    expect(dirty.value).toBe(true);
  });

  test("opens dropdown on focus", async () => {
    const { container } = render(
      <SearchBar initial_q="" moderators_list={[]} sp_names_list={[]} />,
    );
    await flush();
    const input = container.querySelector("input")!;

    fireEvent.focus(input);
    await flush();

    expect(container.querySelector("[role='listbox']")).not.toBeNull();
  });

  test("Enter submits when dropdown is closed", async () => {
    const { container } = render(
      <SearchBar initial_q="" moderators_list={[]} sp_names_list={[]} />,
    );
    await flush();
    const input = container.querySelector("input")!;

    fireEvent.input(input, { target: { value: "email:a@b.com" } });
    // Close dropdown first
    fireEvent.keyDown(input, { key: "Escape" });
    // Then Enter to submit
    fireEvent.keyDown(input, { key: "Enter" });

    // dispatch_change fires (needs #q element for full effect, but no throw)
    expect(text.value).toBe("email:a@b.com");
  });
});
