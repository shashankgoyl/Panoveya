import { packageOptions } from "@/lib/forms/options";
import { businessEnquirySchema } from "@/lib/forms/schemas";
import { handleLeadRequest } from "@/lib/leads/handle-request";

export async function POST(request: Request) {
  return handleLeadRequest(request, businessEnquirySchema, (d) => ({
    kind: "business-enquiry",
    subject: `New enquiry — ${d.businessName} (${d.location})`,
    replyTo: d.email || undefined,
    fields: [
      { label: "Name", value: d.name },
      { label: "Business name", value: d.businessName },
      { label: "Type of space", value: d.businessType },
      { label: "Area / city", value: d.location },
      { label: "WhatsApp", value: d.phone },
      { label: "Email", value: d.email || "Not given" },
      { label: "Needs", value: d.serviceRequired },
      { label: "Size of space", value: d.venueSize || "Not given" },
      { label: "When", value: d.timing || "Not given" },
      ...(d.packageInterest
        ? [{ label: "Package of interest", value: packageOptions.find((p) => p.value === d.packageInterest)?.label ?? "" }]
        : []),
      { label: "Note", value: d.message ?? "" },
      { label: "Consent to be contacted", value: d.consent ? "Yes" : "No" },
    ],
    table: "business_enquiries",
    record: {
      name: d.name,
      business_name: d.businessName,
      business_type: d.businessType,
      location: d.location,
      email: d.email ?? "",
      phone: d.phone,
      service_required: d.serviceRequired,
      package_interest: d.packageInterest || null,
      venue_size: d.venueSize || null,
      message: [d.timing ? `When: ${d.timing}` : "", d.message ?? ""].filter(Boolean).join("\n") || null,
      consent: d.consent === true,
    },
  }));
}
