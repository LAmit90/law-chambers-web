import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { contactEnquirySchema } from "@/lib/validation";
import { checkRateLimit } from "@/lib/rateLimit";

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip") || "unknown";
}

function sanitizeText(value: string): string {
  return value.replace(/[<>]/g, "").trim();
}

export async function POST(request: NextRequest) {
  const clientIp = getClientIp(request);
  const rate = checkRateLimit(clientIp);

  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        message: `Too many enquiry attempts. Please wait ${rate.retryAfterSec} seconds or call our chambers directly.`,
      },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSec) },
      }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid request payload." },
      { status: 400 }
    );
  }

  const parsed = contactEnquirySchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] || "");
      if (key && !fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }

    return NextResponse.json(
      {
        ok: false,
        message: "Please review the highlighted fields and resubmit.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const referenceId = `BLC-${randomUUID().slice(0, 8).toUpperCase()}`;
  const submission = {
    referenceId,
    fullName: sanitizeText(parsed.data.fullName),
    phone: sanitizeText(parsed.data.phone),
    email: sanitizeText(parsed.data.email),
    practiceArea: parsed.data.practiceArea,
    description: sanitizeText(parsed.data.description),
    receivedAt: new Date().toISOString(),
  };

  // Optional webhook forwarding (e.g., email/CRM integration via env var)
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const webhookRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(submission),
      });
      if (!webhookRes.ok) {
        console.error(
          `[contact-api] Webhook responded with HTTP ${webhookRes.status} for ${referenceId}`
        );
      }
    } catch (err) {
      console.error(`[contact-api] Webhook delivery failed for ${referenceId}`, err);
    }
  } else {
    // Log metadata only in development/preview (avoid logging full personal description)
    console.info(
      `[contact-api] Enquiry ${referenceId} received for practice area "${submission.practiceArea}" at ${submission.receivedAt}`
    );
  }

  return NextResponse.json(
    {
      ok: true,
      referenceId,
      message:
        "Thank you. Your enquiry has been recorded. Our chambers will contact you during office hours (Mon–Sat, 10:00 AM – 8:00 PM).",
    },
    { status: 201 }
  );
}
