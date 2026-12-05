import "server-only";
import { NextResponse } from "next/server";
import type { z } from "zod";
import type { LeadApiResponse } from "@/lib/forms/schemas";
import { deliverLead, type Lead } from "./deliver";
import { storeLead, updateEmailStatus } from "./store";
import {
  clientKey,
  isRateLimited,
  looksAutomated,
  markDelivered,
  wasAlreadyDelivered,
} from "./guards";

const json = (body: LeadApiResponse, status: number) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

/**
 * Shared POST handler for lead forms:
 * parse → spam checks → rate limit → validate → save to Supabase → email → honest response.
 * A success response is only returned after the lead has actually been saved or emailed.
 */
export async function handleLeadRequest<S extends z.ZodType>(
  request: Request,
  schema: S,
  toLead: (data: z.output<S>) => Lead,
): Promise<NextResponse> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, code: "BAD_REQUEST", message: "We couldn't read that submission." }, 400);
  }
  if (!body || typeof body !== "object") {
    return json({ ok: false, code: "BAD_REQUEST", message: "We couldn't read that submission." }, 400);
  }

  const raw = body as Record<string, unknown>;

  if (looksAutomated(raw)) {
    return json(
      {
        ok: false,
        code: "SPAM_SUSPECTED",
        message: "Your submission couldn't be accepted. Please wait a moment and try again.",
      },
      400,
    );
  }

  if (isRateLimited(clientKey(request.headers))) {
    return json(
      {
        ok: false,
        code: "RATE_LIMITED",
        message: "Too many submissions from your connection. Please try again in a few minutes.",
      },
      429,
    );
  }

  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Record<string, string[]> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      (fieldErrors[key] ??= []).push(issue.message);
    }
    return json(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        message: "Please check the highlighted fields.",
        fieldErrors,
      },
      422,
    );
  }

  const submissionId =
    typeof raw.submissionId === "string" ? raw.submissionId : undefined;
  if (wasAlreadyDelivered(submissionId)) {
    return json({ ok: true, message: "We've already received this submission." }, 200);
  }

  const lead = toLead(parsed.data);

  // 1. Save to Supabase first, so the lead is never lost even if email fails.
  const stored = await storeLead(lead, {
    submissionId,
    sourcePage: pagePath(request.headers.get("referer")),
    country: request.headers.get("x-vercel-ip-country"),
  });
  if (stored.status === "duplicate") {
    return json({ ok: true, message: "We've already received this submission." }, 200);
  }
  if (stored.status === "failed") console.error(`[leads] Supabase save failed: ${stored.reason}`);

  // 2. Send the notification email.
  const emailed = await deliverLead(lead);
  if (emailed.status === "failed") console.error(`[leads] Email failed: ${emailed.reason}`);
  if (stored.status === "stored") {
    await updateEmailStatus(lead, stored.id, emailed.status);
  }

  // 3. Honest response: success only if the lead was saved OR emailed.
  if (stored.status === "stored" || emailed.status === "sent") {
    markDelivered(submissionId);
    return json({ ok: true, message: "Thank you — your details have been received." }, 200);
  }

  if (stored.status === "not_configured" && emailed.status === "not_configured") {
    console.warn(
      "[leads] Neither Supabase nor email is configured. The submission was NOT saved or sent.",
    );
    return json(
      {
        ok: false,
        code: "NOT_CONFIGURED",
        message:
          "Our online form isn't connected yet, so your details have not been sent.",
      },
      503,
    );
  }

  return json(
    {
      ok: false,
      code: "DELIVERY_FAILED",
      message: "Something went wrong while sending your details. Please try again shortly.",
    },
    502,
  );
}

/** Path of the page the form was submitted from, taken from the Referer header. */
function pagePath(referer: string | null) {
  if (!referer) return null;
  try {
    return new URL(referer).pathname.slice(0, 300);
  } catch {
    return null;
  }
}
