import { partnerApplicationSchema } from "@/lib/forms/schemas";
import { handleLeadRequest } from "@/lib/leads/handle-request";

/** Referral partners (designers, brokers, planners, clients) who send businesses our way. */
export async function POST(request: Request) {
  return handleLeadRequest(request, partnerApplicationSchema, (d) => ({
    kind: "partner-application",
    subject: `New partner — ${d.fullName} (${d.profession})`,
    replyTo: d.email,
    fields: [
      { label: "Full name", value: d.fullName },
      { label: "Email", value: d.email },
      { label: "Phone", value: d.phone },
      { label: "Area / city", value: d.location },
      { label: "What they do", value: d.profession },
      { label: "Business to refer", value: d.referral ?? "" },
      { label: "Message", value: d.message ?? "" },
      { label: "Consent to be contacted", value: d.consent ? "Yes" : "No" },
    ],
    table: "partner_applications",
    record: {
      full_name: d.fullName,
      email: d.email,
      phone: d.phone,
      location: d.location,
      profession: d.profession,
      referral: d.referral ?? null,
      message: d.message ?? null,
      consent: d.consent === true,
    },
  }));
}
