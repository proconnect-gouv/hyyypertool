/**
 * Island Factory
 *
 * Creates server-side Island wrapper components that mount hono/jsx/dom components on the client.
 *
 * Supports two rendering modes:
 * - `hydrate`: Pre-renders HTML on server, then re-renders it on client (hono/jsx/dom replaces the server markup)
 * - `render`: Client-only rendering (lighter server load, accepts flash/layout shift)
 *
 * @example
 * ```tsx
 * // With hydration (SSR + client interactivity)
 * export const CounterIsland = createIsland({
 *   component: Counter,
 *   clientPath: '/src/ui/demo/counter.client.js',
 *   mode: 'hydrate'
 * });
 *
 * // Client-only rendering
 * export const NotificationIsland = createIsland({
 *   component: NotificationContainer,
 *   clientPath: '/src/ui/notifications/notifications.client.js',
 *   mode: 'render'
 * });
 * ```
 */

import type { NonceVariablesContext } from "#src/middleware/nonce";
import type { Child, FC } from "hono/jsx";
import { useRequestContext } from "hono/jsx-renderer";
import { randomUUID } from "node:crypto";

//

export type IslandMode = "hydrate" | "render";

export interface CreateIslandOptions<P = Record<string, unknown>> {
  /** The component to wrap (must be imported from .client.tsx file) */
  component: FC<P>;
  /** The client-side bundle path using import map (e.g., '/src/ui/demo/counter.client.js') */
  clientPath: string;
  /** Rendering mode: 'hydrate' for SSR+hydration, 'render' for client-only */
  mode: IslandMode;
  /** Component export name in client bundle (defaults to component.name) */
  exportName?: string;
  /** Custom island tag name (defaults to 'x-island') */
  tagName?: string;
  /** Custom root element tag name (defaults to 'x-island-root') */
  rootTagName?: string;
  /** Props serializer (defaults to JSON.stringify for complex props) */
  serializeProps?: (props: Partial<P>) => string;
}

export interface IslandProps {
  children?: Child;
}

/**
 * Creates an Island wrapper component
 *
 * @param options Island configuration
 * @returns Server-side Island component
 */
export function createIsland<P extends Record<string, unknown>>(
  options: CreateIslandOptions<P>,
) {
  const {
    component: Component,
    clientPath,
    mode,
    exportName = Component.name,
    tagName = "x-island",
    rootTagName = "x-island-root",
    serializeProps = (props) =>
      JSON.stringify(props)
        .replace(/</g, "\\u003c")
        .replace(/>/g, "\\u003e")
        .replace(/&/g, "\\u0026"),
  } = options;

  if (!exportName) {
    throw new Error(
      "createIsland: component must have a name or exportName must be provided",
    );
  }

  /**
   * Island wrapper component
   *
   * Renders the component on server (if mode='hydrate') and generates
   * the client-side render script
   */
  return function Island(props: P & IslandProps) {
    const {
      var: { nonce },
    } = useRequestContext<NonceVariablesContext>();
    const { children, ...rest } = props;
    const root_id = randomUUID();

    // VNode children (objects) can't be JSON-serialized for the client render;
    // primitive children (strings/numbers) serialize normally.
    const isVNodeChildren =
      children !== null &&
      children !== undefined &&
      typeof children === "object";

    const serializableProps = isVNodeChildren
      ? rest
      : { ...rest, ...(children !== undefined ? { children } : {}) };

    const islandScript = generateIslandScript(
      clientPath,
      exportName,
      root_id,
      serializableProps as Partial<P>,
      serializeProps,
    );

    const IslandTag = tagName as any;
    const RootTag = rootTagName as any;

    return (
      <IslandTag>
        <RootTag id={root_id}>
          {mode === "hydrate" && (
            <Component {...(serializableProps as P)} />
          )}
        </RootTag>
        {isVNodeChildren && children}
        <script
          dangerouslySetInnerHTML={{ __html: islandScript }}
          defer
          nonce={nonce}
          type="module"
        />
      </IslandTag>
    );
  };
}

//

/**
 * Generates island script for client-side rendering
 */
function generateIslandScript<P>(
  clientPath: string,
  exportName: string,
  rootId: string,
  props: Partial<P>,
  serializeProps: (props: Partial<P>) => string,
): string {
  const serializedProps = serializeProps(props);

  return `
import { jsx, render } from "hono/jsx/dom";
import { ${exportName} } from "${clientPath}";
const props = ${serializedProps};
let mounted = false;
const mount_island = () => {
  if (mounted) return;
  const el = document.getElementById("${rootId}");
  if (el) { render(jsx(${exportName}, props), el); mounted = true; }
};
document.addEventListener("DOMContentLoaded", mount_island);
document.addEventListener("htmx:load", mount_island);
mount_island();
`.trim();
}
