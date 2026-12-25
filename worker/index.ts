import { json, routeRequest } from "./base.ts";

export interface Env {
  ASSETS: Fetcher;
}

// Security headers for the static assets (CSP etc.) live in public/_headers;
// Cloudflare serves assets without invoking the Worker.
export default {
  fetch: (request, env, ctx) => routeRequest(request, env, ctx, handleApi),
} satisfies ExportedHandler<Env>;

/** The app is a pure client: there is no API, every `/api` path is a 404. */
async function handleApi(_request: Request, _env: Env, _ctx: ExecutionContext): Promise<Response> {
  return json({ error: "not_found" }, 404);
}
