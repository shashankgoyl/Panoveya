/** Select options shared by forms, validation and email templates. */

export const businessTypes = [
  "Café / restaurant",
  "Gym / fitness",
  "Hostel / PG",
  "Salon / spa / clinic",
  "Office / coworking",
  "Hotel / homestay",
  "Shop / showroom",
  "Venue / banquet",
  "Library / reading hall",
  "Other",
] as const;

export const servicesRequired = [
  "360° on Google Maps",
  "3D walkthrough tour",
  "Both",
  "Not sure yet",
] as const;

export const spaceSizes = [
  "Small (1 room)",
  "Medium (2–4 areas)",
  "Large (5+ areas or floors)",
  "Multiple outlets",
] as const;

export const timingOptions = ["This week", "This month", "Just exploring"] as const;

export const packageOptions = [
  { value: "starter", label: "Starter — small cafés, shops and compact spaces" },
  { value: "professional", label: "Professional — restaurants, boutique hotels and venues" },
  { value: "enterprise", label: "Enterprise — resorts, multi-location and complex properties" },
] as const;

export const photographyExperience = [
  "New to 360° photography (some general photography experience)",
  "Less than 1 year of 360° work",
  "1–3 years of 360° work",
  "More than 3 years of 360° work",
] as const;

export const availabilityOptions = [
  "Weekdays",
  "Weekends",
  "Flexible / full-time",
  "Occasional projects only",
] as const;

export const volunteerRoles = [
  "Find businesses",
  "Help on shoots",
  "Both",
  "Shoot with my own 360° camera (anywhere in India)",
] as const;

export const partnerProfessions = [
  "Interior designer / architect",
  "Property broker / real estate",
  "Café or restaurant consultant",
  "Event / wedding planner",
  "Business owner (existing client)",
  "Other",
] as const;
