/** The SpotVibe team, shown on /team with direct contact buttons. */
export type TeamMember = {
  name: string;
  role: string;
  /** What to contact this person about. */
  about: string;
  /** Display format with country code. */
  phone: string;
  instagram: string;
  /** Full LinkedIn profile URL, if any. */
  linkedin?: string;
  /** Square profile photo in public/team/ (shows initials when missing). */
  photo?: string;
};

export const team: TeamMember[] = [
  {
    name: "Shashank Goyal",
    role: "Co-founder · Technical",
    about: "Website, Google Maps publishing and anything technical.",
    phone: "+91 89291 55621",
    instagram: "shashank._goyal",
    linkedin: "https://www.linkedin.com/in/shashank-goyal-006593203/",
    photo: "/team/shashank-v3.jpg",
  },
  {
    name: "Ujjawal Gupta",
    role: "Co-founder · Shoots",
    about: "Booking and planning your 360° shoot on site.",
    phone: "+91 79063 38849",
    instagram: "ujjawal_764",
    photo: "/team/ujjawal-v2.jpg",
  },
  {
    name: "Naman Gupta",
    role: "Co-founder · Social Media",
    about: "Instagram and YouTube features, reels and collaborations.",
    phone: "+91 63781 38602",
    instagram: "oye._naman_",
    photo: "/team/naman-v2.jpg",
  },
];

/** "+91 89291 55621" → "918929155621" for tel: and wa.me links. */
export const digitsOnly = (phone: string) => phone.replace(/\D/g, "");
