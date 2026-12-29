// Must be imported before ./__server: that file belongs to Runable and calls Bun.serve itself,
// so the security settings are added to the call here.
const securityHeaders = {
  "Content-Security-Policy": [
    "default-src 'self'",
    // r.lilstts.com: Runable's visit statistics (public/runable.js)
    "img-src 'self' data: blob: https://r.lilstts.com",
    "connect-src 'self' https://r.lilstts.com",
    "style-src 'self' 'unsafe-inline'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'self'",
  ].join("; "),
  "Strict-Transport-Security": "max-age=31536000",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "SAMEORIGIN",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), geolocation=(), microphone=()",
};

type FetchOptions = {
  fetch: (request: Request, server: unknown) => Response | Promise<Response>;
};

const serve = Bun.serve as (options: object) => ReturnType<typeof Bun.serve>;

Bun.serve = ((options: FetchOptions) =>
  serve({
    ...options,
    // Bun's development error page shows source code to visitors.
    development: false,
    maxRequestBodySize: 100_000,
    async fetch(request: Request, server: unknown) {
      const response = await options.fetch(request, server);
      for (const [name, value] of Object.entries(securityHeaders)) response.headers.set(name, value);
      // The Runable API core lets any website send a visitor's credentials.
      response.headers.delete("Access-Control-Allow-Credentials");
      return response;
    },
  })) as typeof Bun.serve;
