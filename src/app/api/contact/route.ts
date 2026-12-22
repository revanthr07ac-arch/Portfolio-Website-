import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  website?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeLine(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\r\n]+/g, " ").trim().slice(0, maxLen);
}

function sanitizeMessage(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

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

  const toEmail =
    process.env.CONTACT_TO_EMAIL ||
    process.env.NEXT_PUBLIC_CONTACT_EMAIL ||
    "revanthr7474@gmail.com";
  const resendApiKey = process.env.RESEND_API_KEY;
  const smtpHost = process.env.SMTP_HOST;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;

  const textBody = [
    `Portfolio Enquiry from ${name}`,
    `Reply-To: ${email}`,
    `Subject: ${subject}`,
    "",
    message,
  ].join("\n");

  if (resendApiKey && toEmail) {
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL ||
      "Portfolio Contact <onboarding@resend.dev>";

    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `[Portfolio] ${subject}`,
        text: textBody,
      }),
    });

    if (!resendRes.ok) {
      const errDetail = await resendRes.text().catch(() => "");
      console.error("Resend contact error:", resendRes.status, errDetail);
      return NextResponse.json(
        {
          ok: false,
          error:
            "Email delivery service failed to send your message. Please reach out directly via Instagram or email.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      message: "Message sent successfully. I'll get back to you soon.",
    });
  }

  if (smtpHost && smtpUser && smtpPass && toEmail) {
    try {
      const port = Number(process.env.SMTP_PORT || 587);
      const secure = process.env.SMTP_SECURE === "true" || port === 465;

      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port,
        secure,
        auth: { user: smtpUser, pass: smtpPass },
      });

      await transporter.sendMail({
        from: process.env.CONTACT_FROM_EMAIL || smtpUser,
        to: toEmail,
        replyTo: email,
        subject: `[Portfolio] ${subject}`,
        text: textBody,
      });

      return NextResponse.json({
        ok: true,
        message: "Message sent successfully. I'll get back to you soon.",
      });
    } catch (error) {
      console.error("SMTP contact error:", error);
      return NextResponse.json(
        {
          ok: false,
          error:
            "SMTP mail server could not deliver your message. Please reach out via Instagram or email.",
        },
        { status: 502 }
      );
    }
  }

  if (webhookUrl) {
    try {
      const hookRes = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ name, email, subject, message }),
      });

      if (!hookRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            error:
              "Message webhook rejected the submission. Please reach out via Instagram or email.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        message: "Message delivered successfully. Thank you for reaching out!",
      });
    } catch (error) {
      console.error("Webhook contact error:", error);
      return NextResponse.json(
        {
          ok: false,
          error:
            "Could not reach the contact webhook. Please reach out via Instagram or email.",
        },
        { status: 502 }
      );
    }
  }

  return NextResponse.json(
    {
      ok: false,
      error:
        "Contact email delivery is not configured on the server yet (set RESEND_API_KEY, SMTP settings, or CONTACT_WEBHOOK_URL). You can reach me directly on Instagram (@revanth.poojaryyy) or via email.",
    },
    { status: 503 }
  );
}
