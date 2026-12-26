/**
 * Central site content for the Gainesville Bengali Association website.
 */

/* ── Navigation ─────────────────────────────────────────────────── */

export interface NavChild {
  label: string;
  to: string;
}

export interface NavItem {
  label: string;
  to?: string;
  children?: NavChild[];
}

export const navItems: NavItem[] = [
  { label: "Home", to: "/" },
  {
    label: "About Us",
    children: [
      { label: "About GNVBNG", to: "/about" },
      { label: "Our Team", to: "/team" },
      { label: "Nonprofit Certification", to: "/nonprofit" },
    ],
  },
  {
    label: "Events",
    children: [
      { label: "Yearly Events", to: "/events" },
      { label: "Event Archives", to: "/events/archive" },
    ],
  },
  { label: "Annual Magazine", to: "/magazine" },
  {
    label: "More",
    children: [
      { label: "Contact Us", to: "/contact" },
      { label: "Donate", to: "/donate" },
    ],
  },
];

export const tagline = "Celebrating Culture • Community • Tradition";
export const brandName = "Gainesville Bengali Association";

/* ── Home: mission cards ────────────────────────────────────────── */

export interface MissionCard {
  emoji: string;
  title: string;
  text: string;
}

export const missionCards: MissionCard[] = [
  {
    emoji: "🎉",
    title: "Cultural Events",
    text: "To organize and celebrate Bengali social and cultural events in Gainesville, Florida.",
  },
  {
    emoji: "📚",
    title: "Cultural Education",
    text: "To promote appreciation and understanding of Bengali culture, language, literature, and traditions.",
  },
  {
    emoji: "👨‍👩‍👧‍👦",
    title: "Community Learning",
    text: "To teach Bengali language, culture and traditions to children of all communities.",
  },
  {
    emoji: "🤝",
    title: "Cultural Collaboration",
    text: "To cooperate with diverse cultural groups and regional organizations in sharing Bengali culture.",
  },
];

/* ── About: values cards ────────────────────────────────────────── */

export const valuesCards: MissionCard[] = [
  {
    emoji: "🎭",
    title: "Culture",
    text: "Celebrating Bengali music, dance, literature, and art.",
  },
  {
    emoji: "🤝",
    title: "Community",
    text: "Building meaningful connections among Bengalis in Gainesville.",
  },
  {
    emoji: "📚",
    title: "Heritage",
    text: "Passing Bengali traditions and language to the next generation.",
  },
  {
    emoji: "🌎",
    title: "Inclusion",
    text: "Welcoming Bengalis from across the world.",
  },
];

/* ── Team ───────────────────────────────────────────────────────── */

export interface BoardMember {
  name: string;
  role: string;
}

export const boardMembers: BoardMember[] = [
  { name: "Sandip Ray", role: "President" },
  { name: "Susmita Datta", role: "Vice President" },
  { name: "Chaitee Debi", role: "Secretary" },
  { name: "Carlos Batist", role: "Treasurer" },
  { name: "Swapnanil Goswami", role: "Student President" },
  { name: "Raktim Saha", role: "Student Vice President" },
  { name: "Avirup Sinha", role: "Student Secretary" },
];

export const trustees: string[] = ["Indraneel Bhattacharya", "Malay Ghosh"];

export const executiveCommittee: string[] = [
  "Rimjhim Banerjee-Batist",
  "Baibhab Chatterjee",
  "Prama Jati",
  "Mekhala Chakraborty",
  "Rajen Mitra",
  "Prodip Bose",
];

/* ── Nonprofit: "what this means" cards ─────────────────────────── */

export const nonprofitCards: MissionCard[] = [
  {
    emoji: "💰",
    title: "Tax Deductible Donations",
    text: "All donations, cash or in kind, may be treated as tax-deductible. Receipts are provided for documentation purposes.",
  },
  {
    emoji: "📊",
    title: "Fundraising Ability",
    text: "We are able to raise funds officially through members and external organizations.",
  },
  {
    emoji: "🏷️",
    title: "Discounts & Support",
    text: "Eligibility for discounted rates and support for community events and activities.",
  },
];

/* ── Footer ─────────────────────────────────────────────────────── */

export const registrationLine =
  "GAINESVILLE BENGALI ASSOCIATION — REGISTRATION #CH49671";
export const disclaimerLine =
  "A COPY OF THE OFFICIAL REGISTRATION AND FINANCIAL INFORMATION MAY BE OBTAINED FROM THE DIVISION OF CONSUMER SERVICES BY CALLING TOLL-FREE (800-435-7352) WITHIN THE STATE.";
export const endorsementLine =
  "REGISTRATION DOES NOT IMPLY ENDORSEMENT, APPROVAL, OR RECOMMENDATION BY THE STATE.";
export const copyrightLine = `Copyright © ${new Date().getFullYear()} Gainesville Bengali Association — All Rights Reserved.`;

/* ── Social / contact ───────────────────────────────────────────── */

export const facebookUrl = "https://www.facebook.com/groups/206578439359910/";
export const poBox =
  "Gainesville Bengali Association, P.O. Box 357473, Gainesville, Florida 32635-0000";
/** No email inbox yet — show "Coming soon" on the contact page. */
export const contactEmail = "Coming soon";

/* ── Donate ─────────────────────────────────────────────────────── */

export const zelleNumber = "+1 (352) 262-8694";
export const zelleRecipient = "Indraneel";
export const venmoHandle = "@GNVBNG";
export const venmoUrl = "https://venmo.com/GNVBNG";
/** PayPal (one-time or monthly donation) */
export const paypalUrl = "https://www.paypal.com/us/fundraiser/charity/2683914";

/* ── Misc ───────────────────────────────────────────────────────── */

export const bylawsUrl = "https://gnvbng-website.vercel.app/pdfs/bylaws.pdf";
export const durgaPujoVideoId = "b96pdUn5VQ4";

/** Real photos used by the original site (media.base44.com). */
const IMG_BASE =
  "https://media.base44.com/images/public/6a5a9ec358a8b914e5a9471c";

export const heroSlides = [
  {
    image: `${IMG_BASE}/c6a440c59_generated_396c9c77.png`,
    alt: "Traditional Bengali oil lamp (Pradip) glowing during a festival",
  },
  {
    image: `${IMG_BASE}/434aedf33_generated_50b4b4d5.png`,
    alt: "Bengali women performing a classical dance in traditional sarees",
  },
  {
    image: `${IMG_BASE}/60ab5e6a3_generated_ce90d53a.png`,
    alt: "Multi-generational Bengali community sharing a festive meal together",
  },
];

/** Photos used on the About page. */
export const aboutImages = {
  gathering: `${IMG_BASE}/a2398bca0_generated_71b44148.png`,
  students: `${IMG_BASE}/9187f4456_generated_4a249008.png`,
};
