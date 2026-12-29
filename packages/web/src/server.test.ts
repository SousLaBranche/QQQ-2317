import { afterAll, beforeAll, expect, test } from "bun:test";

const url = "http://localhost:5055";
let server: ReturnType<typeof Bun.spawn>;

beforeAll(async () => {
  server = Bun.spawn(["bun", `${import.meta.dir}/server.ts`], {
    env: { ...process.env, NODE_ENV: "development", PORT: "5055", DATABASE_URL: "file::memory:" },
    stdout: "ignore",
    stderr: "ignore",
  });
  for (let i = 0; i < 50; i++) {
    if (await fetch(`${url}/api/health`).then((r) => r.ok, () => false)) return;
    await Bun.sleep(100);
  }
  throw new Error("server did not start");
});
afterAll(() => server.kill());

test("pages and API carry the security headers", async () => {
  for (const path of ["/", "/api/health"]) {
    const { headers } = await fetch(url + path, { headers: { Origin: "https://evil.example" } });
    expect(headers.get("content-security-policy")).toContain("frame-ancestors 'self'");
    expect(headers.get("x-content-type-options")).toBe("nosniff");
    expect(headers.get("access-control-allow-credentials")).toBeNull();
  }
});

test("a malformed address does not reveal source code", async () => {
  const response = await fetch(`${url}/%`);
  expect(response.status).toBe(500);
  expect(await response.text()).not.toContain("getStaticFilePath");
});

test("an oversized request is refused", async () => {
  const response = await fetch(`${url}/api/rpc/shop/checkout`, { method: "POST", body: "x".repeat(200_000) });
  expect(response.status).toBe(413);
});
