export const site = {
  name: "Aswini College of Nursing",
  group: "SIMS Group of Institutions",
  groupUrl: "https://sims-sooty.vercel.app/",
  city: "Guntur",
  address: "Mangaldas Nagar, Guntur, 522001, Andhra Pradesh",
  phone: { label: "+91 97016 66639", href: "tel:+919701666639" },
  email: "principalascon123@gmail.com",
  map: "https://www.google.com/maps/search/?api=1&query=16.309397%2C80.461546",
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3829.2650293687984!2d80.46154607448776!3d16.309396932964898!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a4a0aae5181e04d%3A0xe1bb44e4dc369299!2sSIMS%20College%20Of%20Nursing!5e0!3m2!1sen!2sin!4v1704140637061!5m2!1sen!2sin",
  // Add the college's real profile addresses here and they appear in the footer.
  social: [] as { label: string; href: string }[],
};

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

/** The strip above the menu. */
export const topLinks: NavItem[] = [
  { label: "Infrastructure", href: "/infrastructure" },
  { label: "Affiliations", href: "/affiliations" },
  { label: "Rules & Regulations", href: "/rules" },
  { label: "Gallery", href: "/gallery" },
];

/** Shown under the banner of inner pages, so related pages are one click apart. */
export const sections: Record<"college" | "study", NavItem[]> = {
  college: [
    { label: "About Aswini", href: "/about" }, { label: "Administration", href: "/administration" }, { label: "Affiliations", href: "/affiliations" },
    { label: "Infrastructure", href: "/infrastructure" }, { label: "Rules & Regulations", href: "/rules" },
  ],
  study: [
    { label: "BSc Nursing", href: "/academics/bsc-nursing" }, { label: "Admissions", href: "/admissions" }, { label: "Results", href: "/results" },
    { label: "Placements", href: "/placements" }, { label: "Alumni", href: "/alumni" },
  ],
};

export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about", children: [{ label: "About Aswini", href: "/about" }, { label: "Administration", href: "/administration" }] },
  { label: "Academics", href: "/academics/bsc-nursing", children: [{ label: "BSc Nursing", href: "/academics/bsc-nursing" }] },
  { label: "Admissions", href: "/admissions" },
  { label: "Alumni", href: "/alumni" },
  { label: "Placements", href: "/placements" },
  { label: "News & Events", href: "/news" },
  { label: "Results", href: "/results" },
  { label: "Contact Us", href: "/contact" },
];
