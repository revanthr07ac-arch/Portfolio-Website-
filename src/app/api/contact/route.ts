import { NextResponse } from "next/server";
import { Resend } from "resend";

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  website?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;

const ipSubmissions = new Map<string, number[]>();

function getClientIp(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    const first = forwardedFor.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "unknown";
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;

  if (ipSubmissions.size > 1000) {
    for (const [key, timestamps] of ipSubmissions.entries()) {
      const recent = timestamps.filter((t) => t > windowStart);
      if (recent.length === 0) {
        ipSubmissions.delete(key);
      } else {
        ipSubmissions.set(key, recent);
      }
    }
  }

  const timestamps = (ipSubmissions.get(ip) || []).filter((t) => t > windowStart);
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = timestamps[0] ?? now;
    const retryAfterSec = Math.max(
      1,
      Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - now) / 1000)
    );
    return { allowed: false, retryAfterSec };
  }

  timestamps.push(now);
  ipSubmissions.set(ip, timestamps);
  return { allowed: true, retryAfterSec: 0 };
}

function sanitizeLine(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\r\n]+/g, " ").trim().slice(0, maxLen);
}

function sanitizeMessage(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

export async function POST(request: Request) {
  const clientIp = getClientIp(request);
  const rate = checkRateLimit(clientIp);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Too many enquiries sent from your network. Please wait a few minutes before trying again.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSec) },
      }
    );
  }

  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  // Honeypot spam trap
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json(
      { ok: false, error: "Submission rejected." },
      { status: 400 }
    );
  }

  const name = sanitizeLine(body.name, 120);
  const email = sanitizeLine(body.email, 200);
  const subject = sanitizeLine(body.subject, 200);
  const message = sanitizeMessage(body.message, 4000);

  const fieldErrors: Record<string, string> = {};
  if (name.length < 2) {
    fieldErrors.name = "Please enter your name (at least 2 characters).";
  }
  if (!EMAIL_REGEX.test(email)) {
    fieldErrors.email = "Please enter a valid email address.";
  }
  if (subject.length < 3) {
    fieldErrors.subject = "Please provide a brief subject.";
  }
  if (message.length < 10) {
    fieldErrors.message = "Please include a message (at least 10 characters).";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please fix the highlighted fields before sending.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const contactEmail = process.env.CONTACT_EMAIL?.trim();
  const fromEmail =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    "Portfolio Contact <onboarding@resend.dev>";

  if (!resendApiKey || !contactEmail) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Email service is not configured yet (missing RESEND_API_KEY or CONTACT_EMAIL). Please reach out directly via Instagram or email.",
      },
      { status: 503 }
    );
  }

  const emailSubject = `New Portfolio Enquiry \u2014 ${subject}`;
  const emailText = [
    "New project enquiry received.",
    "",
    `Name: ${name}`,
    "",
    `Email: ${email}`,
    "",
    `Subject: ${subject}`,
    "",
    "Message:",
    message,
  ].join("\n");

  try {
    const resend = new Resend(resendApiKey);
    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: contactEmail,
      replyTo: email,
      subject: emailSubject,
      text: emailText,
    });

    if (error || !data?.id) {
      console.error("Resend delivery error:", error?.message || "Missing email ID");
      return NextResponse.json(
        {
          ok: false,
          error:
            "Could not deliver your message via email right now. Please try again later or message me directly on Instagram.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      id: data.id,
      message: "Message sent successfully. I'll get back to you soon.",
    });
  } catch (err) {
    console.error(
      "Resend unexpected error:",
      err instanceof Error ? err.message : "Unknown error"
    );
    return NextResponse.json(
      {
        ok: false,
        error:
          "Email delivery service encountered an unexpected error. Please try again later or reach out directly via Instagram.",
      },
      { status: 502 }
    );
  }
}
