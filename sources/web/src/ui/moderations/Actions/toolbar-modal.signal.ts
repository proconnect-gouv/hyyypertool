import { signal } from "hono/jsx/signal";

export const toolbar_open = signal<"accept" | "refusal" | null>(null);
