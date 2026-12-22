export type NavItem = { label: string; href: string };

/** Primary navigation. Anchors point to homepage sections; they also work from inner pages. */
export const mainNav: NavItem[] = [
  { label: "Shoots", href: "/work" },
  { label: "Industries", href: "/industries" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Team", href: "/team" },
  { label: "Volunteer", href: "/volunteer" },
  { label: "Contact", href: "/contact" },
];

/** Phone menu (☰): the main links plus pages with no room in the desktop header. */
export const mobileNav: NavItem[] = [
  ...mainNav.filter((i) => i.href !== "/contact"),
  { label: "Partners", href: "/partners" },
  { label: "Free Listing Check", href: "/free-listing-check" },
  { label: "Contact", href: "/contact" },
];

export const primaryCta: NavItem = { label: "Book a Shoot", href: "/contact#enquiry" };
export const photographerCta: NavItem = {
  label: "Apply to Join the Network",
  href: "/photographer-network#apply",
};

export const companyLinks: NavItem[] = [
  { label: "About SpotVibe", href: "/about" },
  { label: "Team", href: "/team" },
  { label: "Our Shoots", href: "/work" },
  { label: "Areas We Shoot", href: "/areas" },
  { label: "Free Listing Check", href: "/free-listing-check" },
  { label: "Services", href: "/services" },
  { label: "Photographer Network", href: "/photographer-network" },
  { label: "Partners", href: "/partners" },
  { label: "Volunteer", href: "/volunteer" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

export const legalLinks: NavItem[] = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Use", href: "/terms" },
];
