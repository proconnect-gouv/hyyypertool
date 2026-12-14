//

import { jsx } from "hono/jsx";
import { render } from "hono/jsx/dom";
import { InIsland, ISLAND_SRC } from "./index";

//

const rendered = new WeakSet<HTMLElement>();

async function mount(island: HTMLElement) {
  const element = rendered.has(island) ? fresh_copy(island) : island;
  rendered.add(element);
  element.dataset["mounted"] = "";
  const { export: name, props, src } = element.dataset;
  if (!name || !props || !src) {
    throw new Error("x-island: missing data-export, data-props or data-src");
  }
  if (!ISLAND_SRC.test(src)) {
    throw new Error(`x-island: refusing to import ${src}`);
  }
  const module: Record<string, unknown> = await import(src);
  const component = module[name];
  if (typeof component !== "function") {
    throw new Error(`x-island: ${src} has no export ${name}`);
  }
  const parsed: unknown = JSON.parse(props);
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    throw new Error(`x-island: ${name} data-props is not an object`);
  }
  render(
    jsx(InIsland.Provider, { value: true }, jsx(component, { ...parsed })),
    element,
  );
}

function fresh_copy(island: HTMLElement) {
  const element = island.cloneNode(false) as HTMLElement;
  island.replaceWith(element);
  return element;
}

export function mount_islands() {
  for (const element of document.querySelectorAll<HTMLElement>(
    "x-island:not([data-mounted])",
  )) {
    void mount(element);
  }
}

mount_islands();
document.addEventListener("htmx:after:process", mount_islands);
