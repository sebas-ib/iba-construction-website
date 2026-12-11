import { type NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

const MAX_NAME = 100;
const MAX_EMAIL = 254;
const MAX_MESSAGE = 5000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Simple per-IP rate limit: at most RATE_LIMIT messages per RATE_WINDOW_MS.
// Kept in memory, so it resets on restart and is per server instance; enough
// to stop a single script from flooding the inbox.
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const recentRequests = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (recentRequests.get(ip) ?? []).filter(
    (t) => now - t < RATE_WINDOW_MS
  );
  if (recent.length >= RATE_LIMIT) {
    recentRequests.set(ip, recent);
    return true;
  }
  recent.push(now);
  recentRequests.set(ip, recent);
  return false;
}

function badRequest(error: string) {
  return NextResponse.json({ error }, { status: 400 });
}

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() ??
    request.headers.get("x-real-ip") ??
    "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many messages. Please try again later." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return badRequest("Invalid request.");
  }

  const { name, email, message, website } = (body ?? {}) as Record<
    string,
    unknown
  >;

  // Spam trap: real visitors never see this field. Pretend it worked so bots
  // get no signal, but send nothing.
  if (typeof website === "string" && website.trim() !== "") {
    return NextResponse.json({ message: "Your message has been sent." });
  }

  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof message !== "string"
  ) {
    return badRequest("Please fill in your name, email and message.");
  }

  // Line breaks in the name would let someone inject extra email headers.
  const cleanName = name.replace(/[\r\n]+/g, " ").trim();
  const cleanEmail = email.trim();
  const cleanMessage = message.trim();

  if (!cleanName || !cleanEmail || !cleanMessage) {
    return badRequest("Please fill in your name, email and message.");
  }
  if (cleanName.length > MAX_NAME) {
    return badRequest(`Name must be ${MAX_NAME} characters or fewer.`);
  }
  if (cleanEmail.length > MAX_EMAIL || !EMAIL_PATTERN.test(cleanEmail)) {
    return badRequest("Please enter a valid email address.");
  }
  if (cleanMessage.length > MAX_MESSAGE) {
    return badRequest(`Message must be ${MAX_MESSAGE} characters or fewer.`);
  }

  const siteEmail = process.env.MY_EMAIL;
  const sitePassword = process.env.MY_PASSWORD;
  if (!siteEmail || !sitePassword) {
    console.error("Contact form: MY_EMAIL or MY_PASSWORD is not set.");
    return NextResponse.json(
      { error: "Message could not be sent. Please email us directly." },
      { status: 500 }
    );
  }

  const transport = nodemailer.createTransport({
    // "gmail" means smtp.gmail.com, port 465, secure. For another provider,
    // set host/port/secure instead.
    service: "gmail",
    auth: { user: siteEmail, pass: sitePassword },
  });

  try {
    await transport.sendMail({
      from: siteEmail,
      to: siteEmail,
      // Hitting "Reply" answers the visitor. Nothing is sent to their address,
      // so the form can't be used to email strangers.
      replyTo: { name: cleanName, address: cleanEmail },
      subject: `Website message from ${cleanName}`,
      text: `Name: ${cleanName}\nEmail: ${cleanEmail}\n\n${cleanMessage}`,
    });
  } catch (err) {
    console.error("Contact form: failed to send email:", err);
    return NextResponse.json(
      { error: "Message could not be sent. Please email us directly." },
      { status: 500 }
    );
  }

  return NextResponse.json({
    message: "Your message has been sent, we will get back to you shortly",
  });
}
