import { test, expect } from "@playwright/test";
import { contactSchema } from "../src/lib/contact-schema";
test("contact schema rejects invalid email, short messages and honeypots", () => {
  const valid = {
    name: "Example Visitor",
    email: "visitor@example.com",
    subject: "Project conversation",
    message: "I would like to discuss a new development project.",
    website: "",
    startedAt: Date.now() - 5000,
  };
  expect(contactSchema.safeParse(valid).success).toBe(true);
  expect(contactSchema.safeParse({ ...valid, email: "invalid" }).success).toBe(false);
  expect(contactSchema.safeParse({ ...valid, message: "Hi" }).success).toBe(false);
  expect(contactSchema.safeParse({ ...valid, website: "spam" }).success).toBe(false);
});
test("contact endpoint validates requests and reports disabled delivery", async ({ request }) => {
  const url = "http://127.0.0.1:3000";
  const valid = {
    name: "Example Visitor",
    email: "visitor@example.com",
    subject: "Project conversation",
    message: "I would like to discuss a new development project.",
    website: "",
    startedAt: Date.now() - 5000,
  };
  const invalid = await request.post("/api/contact", {
    headers: { Origin: url },
    data: { ...valid, email: "invalid" },
  });
  expect(invalid.status()).toBe(400);
  const crossOrigin = await request.post("/api/contact", {
    headers: { Origin: "https://example.com" },
    data: valid,
  });
  expect(crossOrigin.status()).toBe(403);
  const disabled = await request.post("/api/contact", { headers: { Origin: url }, data: valid });
  expect(disabled.status()).toBe(503);
  expect(await disabled.json()).toHaveProperty("error");
});
