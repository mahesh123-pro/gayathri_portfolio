import { test, expect } from "@playwright/test";
import { POST } from "../src/app/api/contact/route";
const keys = [
  "RESEND_API_KEY",
  "CONTACT_FROM_EMAIL",
  "CONTACT_TO_EMAIL",
  "UPSTASH_REDIS_REST_URL",
  "UPSTASH_REDIS_REST_TOKEN",
  "CONTACT_RATE_LIMIT_SECRET",
  "NODE_ENV",
] as const;
let previous: Record<string, string | undefined> = {};
let originalFetch: typeof fetch;
test.beforeEach(() => {
  previous = Object.fromEntries(keys.map((key) => [key, process.env[key]]));
  originalFetch = globalThis.fetch;
  Object.assign(process.env, {
    RESEND_API_KEY: "test-only-placeholder",
    CONTACT_FROM_EMAIL: "portfolio@example.com",
    CONTACT_TO_EMAIL: "inbox@example.com",
    UPSTASH_REDIS_REST_URL: "https://rate-limit.example.invalid",
    UPSTASH_REDIS_REST_TOKEN: "test-only-placeholder",
    CONTACT_RATE_LIMIT_SECRET: "test-only-secret-with-at-least-32-characters",
    NODE_ENV: "production",
  });
});
test.afterEach(() => {
  globalThis.fetch = originalFetch;
  for (const key of keys) {
    if (previous[key] === undefined)
      delete (process.env as Record<string, string | undefined>)[key];
    else (process.env as Record<string, string | undefined>)[key] = previous[key];
  }
});
function message(overrides: Record<string, unknown> = {}) {
  return new Request("http://127.0.0.1:3000/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json", Origin: "http://127.0.0.1:3000" },
    body: JSON.stringify({
      name: "Example Visitor",
      email: "visitor@example.com",
      subject: "A project conversation",
      message: "I would like to discuss an application development project.",
      website: "",
      startedAt: Date.now() - 5000,
      ...overrides,
    }),
  });
}
test("configured delivery succeeds only after provider acknowledgement", async () => {
  let delivery: Record<string, unknown> | undefined;
  globalThis.fetch = async (input, init) => {
    if (String(input) === "https://rate-limit.example.invalid") return Response.json({ result: 1 });
    if (String(input) === "https://api.resend.com/emails") {
      delivery = JSON.parse(String(init?.body));
      return Response.json({ id: "mock-provider-receipt" });
    }
    throw new Error("Unexpected outbound request");
  };
  const response = await POST(message());
  expect(response.status).toBe(200);
  expect(await response.json()).toHaveProperty("success", true);
  expect(delivery).toMatchObject({
    to: ["inbox@example.com"],
    reply_to: "visitor@example.com",
    subject: "Portfolio: A project conversation",
  });
  expect(delivery?.text).toContain("Example Visitor");
  expect(delivery?.html).toBeUndefined();
});
test("provider rejection never produces a success message", async () => {
  globalThis.fetch = async (input) =>
    String(input) === "https://rate-limit.example.invalid"
      ? Response.json({ result: 1 })
      : Response.json({ error: "provider unavailable" }, { status: 503 });
  const response = await POST(message());
  expect(response.status).toBe(502);
  expect(await response.json()).not.toHaveProperty("success");
});
test("rate limits prevent delivery calls", async () => {
  let calls = 0;
  globalThis.fetch = async (input) => {
    calls++;
    expect(String(input)).toBe("https://rate-limit.example.invalid");
    return Response.json({ result: 6 });
  };
  const response = await POST(message());
  expect(response.status).toBe(429);
  expect(response.headers.get("Retry-After")).toBe("3600");
  expect(calls).toBe(1);
});
test("rate limit outages stop delivery safely", async () => {
  globalThis.fetch = async () => {
    throw new Error("Rate limiter unavailable");
  };
  const response = await POST(message());
  expect(response.status).toBe(503);
  expect(await response.json()).not.toHaveProperty("success");
});
test("spam, rapid submissions, and oversized messages are rejected before delivery", async () => {
  let calls = 0;
  globalThis.fetch = async () => {
    calls++;
    throw new Error("Must not send");
  };
  expect((await POST(message({ website: "spam" }))).status).toBe(400);
  expect((await POST(message({ startedAt: Date.now() }))).status).toBe(400);
  expect((await POST(message({ message: "x".repeat(21000) }))).status).toBe(400);
  expect(calls).toBe(0);
});
