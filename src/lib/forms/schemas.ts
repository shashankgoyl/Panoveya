import { z } from "zod";
import {
  availabilityOptions,
  businessTypes,
  packageOptions,
  photographyExperience,
  servicesRequired,
  spaceSizes,
  partnerProfessions,
  timingOptions,
  volunteerRoles,
} from "./options";

/**
 * Validation schemas shared by the client forms and the API routes.
 * The server always re-validates — never trust client-side validation alone.
 */

const trimmed = (min: number, max: number, label: string) =>
  z
    .string({ error: `Please enter your ${label}.` })
    .trim()
    .min(1, `Please enter your ${label}.`)
    .min(min, `${label[0].toUpperCase()}${label.slice(1)} must be at least ${min} characters.`)
    .max(max, `Please keep this under ${max} characters.`);

const email = z
  .string({ error: "Please enter your email address." })
  .trim()
  .min(1, "Please enter your email address.")
  .max(254, "That email address is too long.")
  .pipe(z.email({ error: "Please enter a valid email address, e.g. name@example.com." }));

/** International phone number with country code, e.g. +91 98765 43210. */
const phone = z
  .string({ error: "Please enter your phone number." })
  .trim()
  .min(1, "Please enter your phone number.")
  .refine((v) => /^\+[1-9][\d\s()-]{6,20}$/.test(v), {
    message: "Include your country code, e.g. +91 98765 43210.",
  })
  .refine(
    (v) => {
      const digits = v.replace(/\D/g, "");
      return digits.length >= 8 && digits.length <= 15;
    },
    { message: "That phone number doesn't look complete." },
  );

const consent = z.literal(true, {
  error: "Please confirm we may contact you about your enquiry.",
});

/** Anti-spam fields included with every submission. */
const antiSpam = {
  /** Honeypot: hidden from people, often filled by bots. Must stay empty. */
  website: z.string().max(0).optional().or(z.literal("")),
  /** Milliseconds since the form was rendered. Submissions that are too fast are rejected. */
  elapsedMs: z.number().int().nonnegative().optional(),
  /** Random token per form session, used to drop accidental duplicate submissions. */
  submissionId: z.string().min(8).max(64).optional(),
};

/**
 * Indian mobile numbers may be typed without the country code (98765 43210);
 * they are stored as +91 98765 43210. Other numbers need their country code.
 */
const whatsappNumber = z
  .string({ error: "Please enter your WhatsApp number." })
  .trim()
  .transform((v) => {
    const digits = v.replace(/\D/g, "");
    if (/^[6-9]\d{9}$/.test(digits)) return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
    if (/^0[6-9]\d{9}$/.test(digits)) return `+91 ${digits.slice(1, 6)} ${digits.slice(6)}`;
    return v;
  })
  .pipe(phone);

export const businessEnquirySchema = z.object({
  businessType: z.enum(businessTypes, { error: "Please pick your type of space." }),
  serviceRequired: z.enum(servicesRequired, { error: "Please pick what you need." }),
  // Optional choices: an untouched radio group sends null.
  venueSize: z.enum(["", ...spaceSizes]).nullish().transform((v) => v ?? ""),
  timing: z.enum(["", ...timingOptions]).nullish().transform((v) => v ?? ""),
  name: trimmed(2, 100, "name"),
  businessName: trimmed(2, 150, "business name"),
  location: trimmed(2, 120, "area or city"),
  phone: whatsappNumber,
  email: z.union([z.literal(""), email]).optional(),
  packageInterest: z.enum(["", ...packageOptions.map((p) => p.value)]).optional(),
  message: z
    .string()
    .trim()
    .max(2000, "Please keep this under 2,000 characters.")
    .optional()
    .or(z.literal("")),
  consent,
  ...antiSpam,
});

export type BusinessEnquiryInput = z.input<typeof businessEnquirySchema>;
export type BusinessEnquiry = z.output<typeof businessEnquirySchema>;

const optionalUrl = z
  .string()
  .trim()
  .max(300, "Please keep this under 300 characters.")
  .optional()
  .or(z.literal(""))
  .refine((v) => !v || /^https?:\/\/[^\s.]+\.[^\s]{2,}$/i.test(v), {
    message: "Please enter a full link starting with https://",
  });

export const photographerApplicationSchema = z.object({
  fullName: trimmed(2, 100, "full name"),
  email,
  phone,
  location: trimmed(2, 120, "city and state"),
  experience: z.enum(photographyExperience, { error: "Please choose your experience level." }),
  equipment: trimmed(3, 1000, "equipment details"),
  portfolioUrl: optionalUrl,
  availability: z.enum(availabilityOptions, { error: "Please choose your availability." }),
  consent,
  ...antiSpam,
});

export type PhotographerApplicationInput = z.input<typeof photographerApplicationSchema>;
export type PhotographerApplication = z.output<typeof photographerApplicationSchema>;

export const volunteerApplicationSchema = z.object({
  fullName: trimmed(2, 100, "full name"),
  email,
  phone,
  location: trimmed(2, 120, "area or city"),
  occupation: trimmed(2, 120, "college or occupation"),
  role: z.enum(volunteerRoles, { error: "Please choose how you'd like to help." }),
  availability: z.enum(availabilityOptions, { error: "Please choose your availability." }),
  motivation: trimmed(10, 1000, "reason"),
  socialUrl: optionalUrl,
  camera: z
    .string()
    .trim()
    .max(120, "Please keep the camera model under 120 characters.")
    .optional()
    .transform((v) => v || undefined),
  consent,
  ...antiSpam,
});

export type VolunteerApplicationInput = z.input<typeof volunteerApplicationSchema>;
export type VolunteerApplication = z.output<typeof volunteerApplicationSchema>;

export const partnerApplicationSchema = z.object({
  fullName: trimmed(2, 100, "full name"),
  email,
  phone,
  location: trimmed(2, 120, "area or city"),
  profession: z.enum(partnerProfessions, { error: "Please choose what you do." }),
  referral: z
    .string()
    .trim()
    .max(500, "Please keep this under 500 characters.")
    .optional()
    .transform((v) => v || undefined),
  message: z
    .string()
    .trim()
    .max(1000, "Please keep this under 1000 characters.")
    .optional()
    .transform((v) => v || undefined),
  consent,
  ...antiSpam,
});

export type PartnerApplicationInput = z.input<typeof partnerApplicationSchema>;
export type PartnerApplication = z.output<typeof partnerApplicationSchema>;

export const listingCheckSchema = z.object({
  businessName: trimmed(2, 120, "business name"),
  mapsUrl: z
    .string()
    .trim()
    .max(500, "Please keep the link under 500 characters.")
    .refine((v) => /^https?:\/\/(maps\.app\.goo\.gl|goo\.gl\/maps|(www\.)?google\.[a-z.]+\/maps|g\.page|maps\.google\.)/i.test(v), {
      message: "Please paste your Google Maps link (Share → Copy link in Google Maps).",
    }),
  businessType: z.enum(businessTypes, { error: "Please choose your type of business." }),
  location: trimmed(2, 120, "area or city"),
  name: trimmed(2, 100, "name"),
  phone,
  email: z
    .string()
    .trim()
    .max(200)
    .optional()
    .or(z.literal(""))
    .refine((v) => !v || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v), { message: "Please enter a valid email, or leave it empty." })
    .transform((v) => v || undefined),
  consent,
  ...antiSpam,
});

export type ListingCheckInput = z.input<typeof listingCheckSchema>;
export type ListingCheck = z.output<typeof listingCheckSchema>;

/** Shape of every JSON response from the lead API routes. */
export type LeadApiResponse =
  | { ok: true; message: string }
  | {
      ok: false;
      code:
        | "VALIDATION_ERROR"
        | "NOT_CONFIGURED"
        | "DELIVERY_FAILED"
        | "RATE_LIMITED"
        | "SPAM_SUSPECTED"
        | "BAD_REQUEST";
      message: string;
      fieldErrors?: Record<string, string[] | undefined>;
    };
