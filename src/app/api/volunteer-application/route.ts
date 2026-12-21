import { volunteerApplicationSchema } from "@/lib/forms/schemas";
import { handleLeadRequest } from "@/lib/leads/handle-request";

/**
 * Volunteer sign-ups. Stored in the photographer_applications table (marked "Volunteer" in
 * the experience column) so no new table is needed.
 */
export async function POST(request: Request) {
  return handleLeadRequest(request, volunteerApplicationSchema, (d) => ({
    kind: "volunteer-application",
    subject: `New volunteer — ${d.fullName} (${d.location})`,
    replyTo: d.email,
    fields: [
      { label: "Full name", value: d.fullName },
      { label: "Email", value: d.email },
      { label: "Phone", value: d.phone },
      { label: "Area / city", value: d.location },
      { label: "College or occupation", value: d.occupation },
      { label: "Wants to help with", value: d.role },
      { label: "Availability", value: d.availability },
      { label: "Why SpotVibe", value: d.motivation },
      { label: "Instagram / LinkedIn", value: d.socialUrl ?? "" },
      { label: "360° camera", value: d.camera ?? "" },
      { label: "Consent to be contacted", value: d.consent ? "Yes" : "No" },
    ],
    table: "photographer_applications",
    record: {
      full_name: d.fullName,
      email: d.email,
      phone: d.phone,
      location: d.location,
      experience: `Volunteer — ${d.role}`,
      equipment: `Volunteer. ${d.camera ? `Camera: ${d.camera}. ` : ""}Occupation: ${d.occupation}. Why: ${d.motivation}`,
      portfolio_url: d.socialUrl || null,
      availability: d.availability,
      consent: d.consent === true,
    },
  }));
}
