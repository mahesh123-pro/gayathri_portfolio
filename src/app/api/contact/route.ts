import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/contact-schema";
import { isContactConfigured } from "@/lib/contact-config";
import { allowContactRequest } from "@/lib/rate-limit";
import { siteUrl } from "@/lib/metadata";
export const runtime = "nodejs";
function reply(error: string, status: number) {
  return NextResponse.json({ error }, { status, headers: { "Cache-Control": "no-store" } });
}
async function limitedJson(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) throw new Error("EMPTY");
  const chunks: Uint8Array[] = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > 20000) {
      await reader.cancel();
      throw new Error("TOO_LARGE");
    }
    chunks.push(value);
  }
  return JSON.parse(Buffer.concat(chunks).toString("utf8")) as unknown;
}
export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const requestUrl = new URL(request.url);
  const expectedOrigin =
    siteUrl || requestUrl.protocol + "//" + (request.headers.get("host") || requestUrl.host);
  if (!origin || origin !== expectedOrigin)
    return reply("Please send your message from this website.", 403);
  if (!request.headers.get("content-type")?.startsWith("application/json"))
    return reply("Please use the contact form.", 415);
  let body: unknown;
  try {
    body = await limitedJson(request);
  } catch {
    return reply("The message could not be read or was too large.", 400);
  }
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success)
    return NextResponse.json(
      { error: "Please check the form fields.", fields: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  if (Date.now() - parsed.data.startedAt < 3000 || Date.now() - parsed.data.startedAt > 86400000)
    return reply("Please take a moment, then try sending again.", 400);
  if (!isContactConfigured())
    return reply("The contact form is unavailable. Please use the email link.", 503);
  try {
    // Only trust Vercel's platform-set identifier; generic hosts share a conservative bucket.
    const identifier = process.env.VERCEL
      ? request.headers.get("x-vercel-forwarded-for") || "shared"
      : "shared";
    if (!(await allowContactRequest(identifier)))
      return NextResponse.json(
        { error: "You’ve reached the message limit. Please try again in an hour or use email." },
        { status: 429, headers: { "Retry-After": "3600" } },
      );
    const { name, email, subject, message } = parsed.data;
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL,
        to: [process.env.CONTACT_TO_EMAIL],
        reply_to: email,
        subject: `Portfolio: ${subject}`,
        text: `From: ${name}\nEmail: ${email}\n\n${message}`,
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok)
      return reply("Your message could not be sent. Please try again or use the email link.", 502);
    const result = (await response.json()) as { id?: string };
    if (!result.id)
      return reply("Delivery could not be confirmed. Please use the email link.", 502);
    return NextResponse.json(
      { success: true, message: "Your message was sent. Thank you for getting in touch." },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return reply("Sending is temporarily unavailable. Please use the email link.", 503);
  }
}
