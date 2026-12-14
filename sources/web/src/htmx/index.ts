//

export type HtmxHeader = {
  "HX-Refresh"?: "true" | "false";
  "HX-Location"?: string;
  "HX-Trigger"?: string;
};

export function dispatch_hx_trigger(response: Response) {
  for (const event of response.headers.get("HX-Trigger")?.split(",") ?? [])
    document.body.dispatchEvent(new CustomEvent(event.trim()));
}

export function hx_trigger_from_body(events: string[]) {
  return events.map((event) => `${event} from:body`);
}

// test mode drops htmx's load delay — readiness polling would otherwise race the request
export function hx_trigger_load(): string {
  return process.env.NODE_ENV === "test" ? "load" : "load delay:1s";
}
export function hx_include(ids: string[]) {
  return ids.map(prefix_id).join(", ");
}
export function prefix_id(name: string) {
  return `#${name}`;
}

export function is_htmx_request(req: Request) {
  return req.headers.get("hx-request") === "true";
}
