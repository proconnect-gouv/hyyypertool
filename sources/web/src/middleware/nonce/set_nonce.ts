//

import type { Env, MiddlewareHandler } from "hono";

//

export function set_nonce(
  value?: string,
): MiddlewareHandler<NonceVariablesContext> {
  return async function set_nonce_middleware({ header, set }, next) {
    const nonce = value ?? crypto.getRandomValues(new Uint8Array(16)).join("");
    set("nonce", nonce);
    header(
      "Content-Security-Policy",
      [
        "base-uri 'self'",
        "object-src 'none'",
        `script-src 'self' 'nonce-${nonce}' 'unsafe-eval'`,
        "script-src-attr 'none'",
      ].join("; "),
    );
    await next();
  };
}
//

export interface NonceVariablesContext extends Env {
  Variables: {
    readonly nonce: string;
  };
}
