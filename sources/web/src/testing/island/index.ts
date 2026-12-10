//

import { InIsland } from "#src/lib/island";
import { jsx, type Child } from "hono/jsx";
import { createRoot, type Root } from "hono/jsx/dom/client";

//

const mounted = new Map<HTMLElement, Root>();

export function render(node: Child) {
  const container = document.body.appendChild(document.createElement("div"));
  const root = createRoot(container);
  root.render(jsx(InIsland.Provider, { value: true }, node));
  mounted.set(container, root);
  return {
    container,
    unmount: () => {
      root.unmount();
      container.remove();
      mounted.delete(container);
    },
  };
}

export function cleanup() {
  for (const [container, root] of mounted) {
    root.unmount();
    container.remove();
  }
  mounted.clear();
}

export function flush() {
  return Bun.sleep(0);
}
