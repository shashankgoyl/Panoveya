import { listingCheckSchema } from "@/lib/forms/schemas";
import { handleLeadRequest } from "@/lib/leads/handle-request";

/** Free Google Maps listing check requests. The team reviews the listing and replies on WhatsApp. */
export async function POST(request: Request) {
  return handleLeadRequest(request, listingCheckSchema, (d) => ({
    kind: "listing-check",
    subject: `Free listing check — ${d.businessName} (${d.location})`,
    replyTo: d.email,
    fields: [
      { label: "Business", value: d.businessName },
      { label: "Google Maps link", value: d.mapsUrl },
      { label: "Type", value: d.businessType },
      { label: "Area / city", value: d.location },
      { label: "Contact name", value: d.name },
      { label: "Phone / WhatsApp", value: d.phone },
      { label: "Email", value: d.email ?? "" },
      { label: "Consent to be contacted", value: d.consent ? "Yes" : "No" },
    ],
    table: "listing_checks",
    record: {
      business_name: d.businessName,
      maps_url: d.mapsUrl,
      business_type: d.businessType,
      location: d.location,
      name: d.name,
      phone: d.phone,
      email: d.email ?? null,
      consent: d.consent === true,
    },
  }));
}
