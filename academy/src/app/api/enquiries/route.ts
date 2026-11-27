import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { validateEnquiry } from "@/lib/validation";
import { saveEnquiry, markNotified } from "@/lib/enquiry-store";
import { centres, programmes, whatsappLink } from "@/lib/content";
export const runtime = "nodejs";
const attempts = new Map<string, { count: number; until: number }>();
export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin) {
    let sameOrigin = false;
    try {
      const source = new URL(origin);
      const host = request.headers.get("host") || new URL(request.url).host;
      sameOrigin =
        ["http:", "https:"].includes(source.protocol) &&
        source.host.toLowerCase() === host.toLowerCase();
    } catch {}
    if (!sameOrigin)
      return NextResponse.json(
        { error: "Please submit this form from the SSBA website." },
        { status: 403 },
      );
  }
  if (!request.headers.get("content-type")?.includes("application/json"))
    return NextResponse.json(
      { error: "Please send a valid form." },
      { status: 415 },
    );
  let body;
  try {
    if (Number(request.headers.get("content-length")) > 8192)
      return NextResponse.json(
        { error: "Your message is too long." },
        { status: 413 },
      );
    const text = await request.text();
    if (Buffer.byteLength(text) > 8192)
      return NextResponse.json(
        { error: "Your message is too long." },
        { status: 413 },
      );
    body = JSON.parse(text);
  } catch {
    return NextResponse.json(
      { error: "Please send a valid form." },
      { status: 400 },
    );
  }
  const result = validateEnquiry(body);
  if (!result.ok)
    return NextResponse.json(
      { error: "Please check the highlighted fields.", fields: result.errors },
      { status: 400 },
    );
  const data = result.data;
  const now = Date.now();
  for (const [k, v] of attempts) {
    if (v.until < now) attempts.delete(k);
  }
  const key = data.phone;
  const attempt = attempts.get(key);
  if (attempt && attempt.until > now && attempt.count >= 5)
    return NextResponse.json(
      {
        error:
          "You’ve sent several requests. Please wait a few minutes or call us.",
      },
      { status: 429 },
    );
  attempts.set(key, { count: (attempt?.count ?? 0) + 1, until: now + 600000 });
  try {
    const saved = saveEnquiry(data);
    const centre =
      centres.find((c) => c.slug === data.centre)?.name ||
      "Help me choose a centre";
    const programme =
      programmes.find((p) => p.id === data.programme)?.name ||
      "Help me choose a programme";
    let notified = false;
    if (
      !saved.duplicate &&
      process.env.SMTP_HOST &&
      process.env.SMTP_FROM &&
      process.env.ENQUIRY_TO
    ) {
      try {
        const transport = nodemailer.createTransport({
          host: process.env.SMTP_HOST,
          port: Number(process.env.SMTP_PORT || 587),
          secure: process.env.SMTP_SECURE === "true",
          auth: process.env.SMTP_USER
            ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
            : undefined,
          connectionTimeout: 8000,
          greetingTimeout: 8000,
          socketTimeout: 10000,
        });
        await transport.sendMail({
          from: process.env.SMTP_FROM,
          to: process.env.ENQUIRY_TO,
          replyTo: data.email || undefined,
          subject: `SSBA ${data.type} enquiry • ${centre}`,
          text: `Reference: ${saved.id}
Name: ${data.name}
Phone: ${data.phone}
Email: ${data.email || "Not provided"}
Centre: ${centre}
Programme: ${programme}
Preferred time: ${data.preference}

${data.message}`,
        });
        markNotified(saved.id);
        notified = true;
      } catch {
        console.error(
          "SSBA: notification unavailable; enquiry retained for follow-up.",
        );
      }
    }
    const message = `Hi SSBA! I’d like to discuss my ${data.type} enquiry.
Name: ${data.name}
Phone: ${data.phone}
Centre: ${centre}
Programme: ${programme}
Preferred time: ${data.preference}
${data.message}
Reference: ${saved.id.slice(0, 8)}`;
    return NextResponse.json(
      {
        id: saved.id,
        notified,
        duplicate: saved.duplicate,
        whatsappUrl: whatsappLink(message),
      },
      {
        status: saved.duplicate ? 200 : 201,
        headers: { "Cache-Control": "no-store" },
      },
    );
  } catch {
    console.error("SSBA: enquiry storage unavailable.");
    return NextResponse.json(
      {
        error:
          "We couldn’t save your request. Please try again, or contact us by phone or WhatsApp.",
      },
      { status: 503 },
    );
  }
}
