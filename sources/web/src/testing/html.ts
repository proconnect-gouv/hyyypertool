//

import { Window, type Node } from "happy-dom";

//

export function parse_html(html: string) {
  const window = new Window();
  const parser = new window.DOMParser();
  return parser.parseFromString(html, "text/html");
}

export function text_of(node: Node | null | undefined) {
  if (!node) return undefined;
  return text_nodes(node).join(" ").replace(/\s+/g, " ").trim();
}

function text_nodes(node: Node): string[] {
  if (node.nodeType === node.TEXT_NODE) return [node.textContent ?? ""];
  return [...node.childNodes].flatMap(text_nodes);
}
