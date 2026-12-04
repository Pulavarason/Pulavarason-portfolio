import { NextResponse } from "next/server";
import { validate, type ContactData } from "@/lib/validation";

const hits = new Map<string, number[]>(); // best-effort limit, per server instance
const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return fail("Invalid request.", 400); }
  if (!body || typeof body !== "object") return fail("Invalid request.", 400);
  if (body.company) return NextResponse.json({ ok: true }); // honeypot
  const s = (k: string) => (typeof body[k] === "string" ? (body[k] as string).trim() : "");
  const data: ContactData = { name: s("name"), email: s("email"), subject: s("subject"), message: s("message") };
  if (Object.keys(validate(data)).length) return fail("Please check the form fields.", 400);

  const key = process.env.RESEND_API_KEY, to = process.env.CONTACT_TO_EMAIL;
  if (!key || !to) return fail("The form is not connected to email yet. Please email me directly.", 503);

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "local";
  const now = Date.now(), recent = (hits.get(ip) ?? []).filter((t) => now - t < 600_000);
  if (recent.length >= 5) return fail("Too many messages. Please try again later.", 429);
  hits.set(ip, [...recent, now]);

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
        to: [to], reply_to: data.email, subject: `Portfolio: ${data.subject}`,
        text: `From: ${data.name} <${data.email}>\n\n${data.message}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) { console.error("Resend error", res.status, await res.text()); return fail("Message could not be sent. Please email me directly.", 502); }
  } catch (err) {
    console.error(err);
    return fail("Message could not be sent. Please email me directly.", 502);
  }
  return NextResponse.json({ ok: true });
}
