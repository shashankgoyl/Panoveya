import "server-only";
import { getSupabaseAdmin } from "@/lib/supabase/server";
import type { Lead } from "./deliver";

export type StoreResult =
  | { status: "stored"; id: string }
  | { status: "duplicate" }
  | { status: "not_configured" }
  | { status: "failed"; reason: string };

export type LeadMeta = {
  submissionId?: string;
  sourcePage?: string | null;
  country?: string | null;
};

/** Saves a validated lead to its Supabase table. Never throws. */
export async function storeLead(lead: Lead, meta: LeadMeta): Promise<StoreResult> {
  const supabase = getSupabaseAdmin();
  if (!supabase) return { status: "not_configured" };

  try {
    const { data, error } = await supabase
      .from(lead.table)
      .insert({
        ...lead.record,
        submission_id: meta.submissionId ?? null,
        source_page: meta.sourcePage ?? null,
        country: meta.country ?? null,
      })
      .select("id")
      .single();

    if (error) {
      // 23505 = unique violation on submission_id: the same form was already saved.
      if (error.code === "23505") return { status: "duplicate" };
      return { status: "failed", reason: `${error.code ?? ""} ${error.message}`.trim() };
    }
    return { status: "stored", id: String(data.id) };
  } catch (err) {
    return { status: "failed", reason: err instanceof Error ? err.message : "Unknown error" };
  }
}

/** Records whether the notification email went out. Best-effort. */
export async function updateEmailStatus(lead: Lead, id: string, emailStatus: string) {
  const supabase = getSupabaseAdmin();
  if (!supabase) return;
  const { error } = await supabase.from(lead.table).update({ email_status: emailStatus }).eq("id", id);
  if (error) console.error(`[leads] Could not update email_status: ${error.message}`);
}
