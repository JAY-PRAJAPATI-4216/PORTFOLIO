import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  website?: string;
}

/**
 * Hidden server-only WhatsApp destination number (India +91).
 * Kept out of static client bundles and returned only as an action URL after form validation.
 */
const DEFAULT_WHATSAPP_NUMBER = "919537739232";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeText(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON request payload." },
      { status: 400 }
    );
  }

  // Honeypot field check: reject automated bots
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json(
      { ok: false, message: "Submission rejected." },
      { status: 400 }
    );
  }

  const name = sanitizeText(String(body.name ?? ""));
  const email = sanitizeText(String(body.email ?? ""));
  const subject = sanitizeText(String(body.subject ?? ""));
  const message = String(body.message ?? "").trim();

  if (name.length < 2 || name.length > 120) {
    return NextResponse.json(
      { ok: false, message: "Name must be between 2 and 120 characters." },
      { status: 400 }
    );
  }

  if (!EMAIL_PATTERN.test(email) || email.length > 180) {
    return NextResponse.json(
      { ok: false, message: "Please provide a valid email address." },
      { status: 400 }
    );
  }

  if (subject.length < 3 || subject.length > 180) {
    return NextResponse.json(
      { ok: false, message: "Subject must be between 3 and 180 characters." },
      { status: 400 }
    );
  }

  if (message.length < 10 || message.length > 5000) {
    return NextResponse.json(
      { ok: false, message: "Message must be between 10 and 5000 characters." },
      { status: 400 }
    );
  }

  const rawDigits = (
    process.env.CONTACT_WHATSAPP_NUMBER?.trim() || DEFAULT_WHATSAPP_NUMBER
  ).replace(/\D/g, "");
  const whatsappNumber =
    rawDigits.length === 10 ? `91${rawDigits}` : rawDigits;

  const formattedMessage = [
    "Hello Jay, I reached out via your portfolio contact form:",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Subject: ${subject}`,
    "",
    "Message:",
    message,
  ].join("\n");

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    formattedMessage
  )}`;

  return NextResponse.json({
    ok: true,
    whatsappUrl,
    message:
      "Your message is formatted and ready. Continue in WhatsApp to send it directly.",
  });
}
