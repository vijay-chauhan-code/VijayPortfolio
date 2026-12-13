import { Resend } from "resend";
import { z } from "zod";
import { schema } from "@/lib/message";
import { person } from "@/data/profile";
function settings() {
  const key = process.env.RESEND_API_KEY?.trim();
  const from = process.env.CONTACT_FROM_EMAIL?.trim();
  const to = process.env.CONTACT_TO_EMAIL?.trim() || person.email;
  return key &&
    from &&
    z.email().safeParse(from).success &&
    z.email().safeParse(to).success
    ? { key, from, to }
    : null;
}
export function GET() {
  return Response.json(
    { available: !!settings() },
    { headers: { "Cache-Control": "no-store" } },
  );
}
// Bound memory and total provider traffic per instance. Only trust forwarded IPs behind a sanitizing proxy.
const attempts = new Map<string, number>();
let resetAt = 0,
  total = 0;
function limited(req: Request) {
  if (Date.now() >= resetAt) {
    attempts.clear();
    total = 0;
    resetAt = Date.now() + 600000;
  }
  const ip =
    req.headers.get("x-forwarded-for")?.split(",").at(-1)?.trim() || "local";
  if (++total > 60) return true;
  const count = (attempts.get(ip) || 0) + 1;
  attempts.set(ip, count);
  return count > 5;
}
function failure(status: number, error: string) {
  return Response.json({ error }, { status });
}
export async function POST(req: Request) {
  if (
    req.headers.get("content-type")?.split(";")[0].trim() !== "application/json"
  )
    return failure(415, "Expected JSON.");
  if (req.headers.get("sec-fetch-site") === "cross-site")
    return failure(403, "Submit from the portfolio contact page.");
  if (limited(req))
    return failure(429, "Too many attempts. Try again in ten minutes.");
  const reader = req.body?.getReader();
  if (!reader) return failure(400, "Missing message.");
  let body = "";
  const decoder = new TextDecoder();
  try {
    let bytes = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.length;
      if (bytes > 24576) {
        await reader.cancel();
        return failure(413, "Message too large.");
      }
      body += decoder.decode(value, { stream: true });
    }
    body += decoder.decode();
  } catch {
    return failure(400, "Could not read message.");
  }
  let input: unknown;
  try {
    input = JSON.parse(body);
  } catch {
    return failure(400, "Invalid JSON.");
  }
  const parsed = schema.safeParse(input);
  if (!parsed.success)
    return failure(422, "Check the form fields and try again.");
  const config = settings();
  if (!config)
    return failure(
      503,
      "Email delivery is unavailable. Please email me directly.",
    );
  const { name, email, subject, message, category } = parsed.data;
  try {
    const { data, error } = await new Resend(config.key).emails.send({
      from: config.from,
      to: config.to,
      replyTo: email,
      subject: "Portfolio inquiry: " + subject,
      text: [
        category || "General Inquiry",
        "From: " + name,
        "Email: " + email,
        "",
        message,
      ].join("\n"),
    });
    if (!error && data?.id) return Response.json({ accepted: true });
  } catch {
    console.error("Contact provider request failed");
  }
  return failure(
    502,
    "Delivery could not be confirmed. Please email me directly.",
  );
}
