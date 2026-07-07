// Eleven Signature Beauty Salon — real data cross-checked across public directory
// listings (see comments below for what's REAL vs PLACEHOLDER per field).

export interface Category {
  id: string;
  name: string;
  image: string;
}

export interface Service {
  id: string;
  name: string;
  price: number;
  duration: string;
}

export interface Stylist {
  id: string;
  name: string;
  role: string;
  initials: string;
}

export interface Review {
  name: string;
  text: string;
}

export const salon = {
  // REAL — from Google/Instagram listings
  name: "Eleven Signature Beauty Salon",
  shortName: "Eleven Signature",
  tagline: "Step Into a World Where Elegance Meets Perfection",
  subTagline: "Premium treatments, expert care, 5-star service in Dubai Marina",
  logo: "/images/logo.png",

  // REAL brand color unavailable (Instagram blocked automated extraction) —
  // Forest Sage palette chosen by Suleman (third round — first two picks, Wine Plum and
  // Amethyst Lavender, were both muted purple-family tones and read as near-identical, so
  // this round deliberately picked a different hue family; see CLAUDE.md Branding Rules)
  colors: {
    bg: "#1C1815",
    bgAlt: "#241F1A",
    surface: "#2B2520",
    border: "#3A322A",
    primary: "#6B8F71",
    primaryDark: "#3A4F3E",
    primaryLight: "#B7D4BA",
    onPrimary: "#12200F",
    // Secondary accent — warm terracotta, contrasts with the cool sage-green primary; used only
    // for decorative elements (stylist avatars, star ratings, success icon), not interactive states
    secondary: "#C1673F",
    secondaryDark: "#7A3D22",
    secondaryLight: "#EBB08C",
    onSecondary: "#2B1208",
    goldGlow: "#A69373",
    cream: "#F5EFE4",
    text: "#F5EFE4",
    textMuted: "#B7AB9A",
    charcoal: "#0E0D0C",
    cardBlack: "#1B1917",
    emerald: "#3E5C42",
    plum: "#5C4A3A",
  },

  // REAL — cross-checked across Tripadvisor/2GIS/HiDubai/Fresha/salonsindubai; hours &
  // unit number had conflicting sources, resolved per Suleman's picks (see project notes)
  contact: {
    area: "Dubai Marina",
    city: "Dubai",
    address: "Marina Tower, Al Haif Road, Dubai Marina, Dubai, UAE",
    phone: "+971 54 385 8111",
    whatsappLink: "https://wa.me/971543858111",
    email: "info@elevensignaturesalon.com", // PLACEHOLDER — no real email found publicly
    hours: "Daily · 9:00 AM – 11:00 PM",
    instagram: "https://instagram.com/eleven.signature",
    facebook: "https://facebook.com/11signature",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Eleven+Signature+Beauty+Salon+Dubai+Marina",
  },

  // PLACEHOLDER headline copy — hero images are real, verified Pexels stock (Instagram
  // photos couldn't be auto-extracted; see CLAUDE.md Images rule)
  hero: {
    titleMain: "Elegance Meets",
    titleEm: "Perfection",
    images: [
      "https://images.pexels.com/photos/7195805/pexels-photo-7195805.jpeg",
      "https://images.pexels.com/photos/6899554/pexels-photo-6899554.jpeg",
      "https://images.pexels.com/photos/13068377/pexels-photo-13068377.jpeg",
    ],
  },
  gallery: [
    "https://images.pexels.com/photos/7750114/pexels-photo-7750114.jpeg",
    "https://images.pexels.com/photos/3993320/pexels-photo-3993320.jpeg",
    "https://images.pexels.com/photos/3865548/pexels-photo-3865548.jpeg",
    "https://images.pexels.com/photos/6628649/pexels-photo-6628649.jpeg",
    "https://images.pexels.com/photos/4677846/pexels-photo-4677846.jpeg",
    "https://images.pexels.com/photos/7755525/pexels-photo-7755525.jpeg",
  ],

  // REAL category names, matching Eleven Signature's published service list
  categories: [
    { id: "hair", name: "Hair Services", image: "https://images.pexels.com/photos/8867400/pexels-photo-8867400.jpeg" },
    { id: "facial", name: "Facial Treatments", image: "https://images.pexels.com/photos/6187305/pexels-photo-6187305.jpeg" },
    { id: "body", name: "Body Treatment", image: "https://images.pexels.com/photos/7020265/pexels-photo-7020265.jpeg" },
    { id: "massage", name: "Massage Services", image: "https://images.pexels.com/photos/6628701/pexels-photo-6628701.jpeg" },
    { id: "nails", name: "Nail Services", image: "https://images.pexels.com/photos/3557600/pexels-photo-3557600.jpeg" },
    { id: "lashes", name: "EyeLashes", image: "https://images.pexels.com/photos/8554941/pexels-photo-8554941.jpeg" },
  ] satisfies Category[],

  // Service names are REAL (pulled from Eleven Signature's public directory listings —
  // 2GIS/HiDubai/Fresha); prices are PLACEHOLDER (not published anywhere) — confirm with
  // the salon before ever stating a price as fact
  services: {
    hair: [
      { id: "hair-1", name: "Ladies Haircut & Blow Dry", price: 180, duration: "60 min" },
      { id: "hair-2", name: "Balayage / Highlights", price: 650, duration: "180 min" },
      { id: "hair-3", name: "Keratin Treatment", price: 700, duration: "150 min" },
      { id: "hair-4", name: "Hair Straightening / Rebonding", price: 550, duration: "150 min" },
    ],
    facial: [
      { id: "facial-1", name: "Signature Hydrating Facial", price: 280, duration: "60 min" },
      { id: "facial-2", name: "Anti-Aging Facial", price: 420, duration: "75 min" },
    ],
    body: [
      { id: "body-1", name: "Body Scrub & Polish", price: 250, duration: "60 min" },
      { id: "body-2", name: "Moroccan Bath", price: 320, duration: "75 min" },
    ],
    massage: [
      { id: "massage-1", name: "Swedish Relaxation Massage", price: 300, duration: "60 min" },
      { id: "massage-2", name: "Deep Tissue Massage", price: 350, duration: "60 min" },
    ],
    nails: [
      { id: "nails-1", name: "Classic Mani-Pedi", price: 180, duration: "75 min" },
      { id: "nails-2", name: "Gel Nail Polish", price: 150, duration: "45 min" },
      { id: "nails-3", name: "Nail Art", price: 220, duration: "60 min" },
    ],
    lashes: [
      { id: "lashes-1", name: "Classic Lash Extensions", price: 250, duration: "90 min" },
      { id: "lashes-2", name: "Lash Lift & Tint", price: 180, duration: "60 min" },
      { id: "lashes-3", name: "Eyebrow Enhancement", price: 120, duration: "30 min" },
    ],
  } as Record<string, Service[]>,

  // PLACEHOLDER — no staff names published anywhere for this salon
  stylists: [
    { id: "stylist-1", name: "[Stylist 1]", role: "Senior Stylist", initials: "S1" },
    { id: "stylist-2", name: "[Stylist 2]", role: "Colorist", initials: "S2" },
    { id: "stylist-3", name: "[Stylist 3]", role: "Beauty Specialist", initials: "S3" },
  ] satisfies Stylist[],

  // PLACEHOLDER — swap for real reviews pulled from the salon's Google/Instagram/Facebook
  reviews: [
    {
      name: "[Client Name]",
      text: "[Real client review text goes here once sourced from the salon's public reviews.]",
    },
    {
      name: "[Client Name]",
      text: "[Real client review text goes here once sourced from the salon's public reviews.]",
    },
    {
      name: "[Client Name]",
      text: "[Real client review text goes here once sourced from the salon's public reviews.]",
    },
  ] satisfies Review[],

  // Fixed structural data — not salon-specific
  times: ["10:00 AM", "11:30 AM", "1:00 PM", "2:30 PM", "4:00 PM", "5:30 PM", "7:00 PM", "8:30 PM"],
  steps: ["Category", "Service", "Stylist", "Date & Time", "Details", "Confirm"],
};
