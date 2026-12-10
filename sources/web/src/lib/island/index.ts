//

import { createContext, jsx, useContext, type FC } from "hono/jsx";

//

export type IslandMode = "hydrate" | "render";

export const InIsland = createContext(false);

export function island<
  P extends Record<string, unknown> & { children?: string },
>(
  module_url: string,
  component: FC<P>,
  { mode = "hydrate" }: { mode?: IslandMode } = {},
) {
  const name = component.name;
  let src: string | undefined;

  return function Island(props: P) {
    if (useContext(InIsland)) return jsx(component, props);

    src ??= client_src(module_url);
    return jsx(
      "x-island",
      {
        "data-export": name,
        "data-props": JSON.stringify(props),
        "data-src": src,
      },
      jsx(
        InIsland.Provider,
        { value: true },
        mode === "hydrate" ? jsx(component, props) : null,
      ),
    );
  };
}

//

export const ISLAND_SRC = /^\/src\/[\w/.-]+\.client\.js$/;

function client_src(module_url: string) {
  const path = new URL(module_url).pathname;
  const src_root = new URL("../../", import.meta.url).pathname;
  const src = `/src/${path.slice(src_root.length).replace(/\.tsx?$/, ".js")}`;
  if (!path.startsWith(src_root) || !ISLAND_SRC.test(src)) {
    throw new Error(
      `island: ${module_url} is not a *.client.tsx under ${src_root}`,
    );
  }
  return src;
}
