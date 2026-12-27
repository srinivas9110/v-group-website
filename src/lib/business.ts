export const SITE_URL = "https://vgroupvijayawada.com";

export const BUSINESS = {
  name: "V Group",
  legalName: "V Group Architectural Fenestration & Interior Works",
  tagline: "Precision uPVC Fenestration & Modular Cupboard Craftsmanship",
  address: "Chuttugunta, Eluru Road, behind TVS Showroom, Vijayawada, Andhra Pradesh",
  shortAddress: "Chuttugunta, Eluru Road, Vijayawada",
  landmark: "Behind TVS Showroom, Chuttugunta, Eluru Road",
  city: "Vijayawada",
  state: "Andhra Pradesh",
  country: "India",
  phones: [
    { label: "+91-7799900950", raw: "7799900950", href: "tel:+917799900950" },
    { label: "+91-9885648142", raw: "9885648142", href: "tel:+919885648142" },
  ],
  email: "acc.vsm@gmail.com",
  hours: "9:00 AM – 6:30 PM",
  coverage: "Vijayawada & Outstation Projects across Andhra Pradesh & Telangana",
  whatsappNumber: "917799900950",
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const defaultMsg =
    "Hello V Group, I would like to book a site measurement and request a quote for uPVC Doors & Windows / Modular Cupboards.";
  const text = encodeURIComponent(customMessage || defaultMsg);
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${text}`;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: "uPVC" | "Modular Cupboards" | "Outstation";
  locality: string;
  scope: string;
  summary: string;
  specs: string[];
  image: string;
  width: number;
  height: number;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "benz-circle-villa-upvc",
    title: "3-Track Sliding Villa Elevation",
    category: "uPVC",
    locality: "Benz Circle, Vijayawada",
    scope: "14 Openings • Charcoal Grey Laminated uPVC + 24mm DGU",
    summary:
      "Full-height 3-track sliding doors with integrated pleated insect mesh and acoustic double-glazed units engineered to cut Eluru Road traffic noise by 34 dB.",
    specs: [
      "Multi-chamber 2.5mm wall profile",
      "24mm Toughened DGU Clear Glass",
      "Galvanized 1.5mm GI steel reinforcement",
      "Multi-point SS 304 locking",
    ],
    image: "/images/hero-upvc-villa.jpg",
    width: 1408,
    height: 768,
  },
  {
    id: "patamata-walkin-wardrobe",
    title: "Floor-to-Ceiling Walnut & Teal Wardrobe",
    category: "Modular Cupboards",
    locality: "Patamata, Vijayawada",
    scope: "3 Bedrooms + Walk-in Dresser • BWP Marine Ply + Matte PU",
    summary:
      "Custom floor-to-ceiling modular wardrobes with integrated loft shutters, sensor-lit open display niches, and soft-close Hettich hardware.",
    specs: [
      "IS:710 BWP Marine Plywood core",
      "Anti-fingerprint matte PU & oak veneer",
      "Soft-close concealed hinges & channels",
      "2mm edge-banded moisture seal",
    ],
    image: "/images/modular-wardrobe-hero.jpg",
    width: 1200,
    height: 900,
  },
  {
    id: "moghalrajpuram-acoustic-casement",
    title: "Soundproof Balcony & Bedroom Casements",
    category: "uPVC",
    locality: "Moghalrajpuram, Vijayawada",
    scope: "9 Casement & French Doors • Pure White Lead-Free uPVC",
    summary:
      "High-seal EPDM double-gasket casement windows and French balcony doors built to withstand coastal monsoon gusts and intense summer heat.",
    specs: [
      "UV-stabilized TiO2 tropical formula",
      "Double EPDM weather-tight seals",
      "Friction stays tested to 25,000 cycles",
      "Saint-Gobain acoustic laminated glass",
    ],
    image: "/images/upvc-casement-balcony.jpg",
    width: 1200,
    height: 900,
  },
  {
    id: "guntur-outstation-loft-utility",
    title: "Guntur Residence Full Storage & Utility",
    category: "Outstation",
    locality: "Brodipet, Guntur (Outstation)",
    scope: "4BHK Modular Cupboards, Lofts & Pantry Storage",
    summary:
      "End-to-end laser measurement, factory-finished modular fabrication in Vijayawada, and clean 6-day on-site installation in Guntur.",
    specs: [
      "HDHMR + BWP moisture-resistant carcass",
      "Warm Alabaster acrylic + fluted oak shutters",
      "Push-to-open overhead loft shutters",
      "Dedicated outstation logistics & installation team",
    ],
    image: "/images/modular-loft-utility.jpg",
    width: 1200,
    height: 900,
  },
];

export const UPVC_FAQS = [
  {
    question: "How well do V Group uPVC windows block Vijayawada summer heat and road noise?",
    answer:
      "Our multi-chambered uPVC profiles paired with 24mm Double Glazed Units (DGU) or acoustic laminated glass reduce external street noise by up to 32–36 dB and significantly cut solar heat gain, keeping AC loads lower during peak Vijayawada summers.",
  },
  {
    question: "Are your uPVC profiles reinforced against monsoon winds and warping?",
    answer:
      "Yes. Every load-bearing frame and sash is internally reinforced with 1.5mm to 2.0mm galvanized GI steel sections, and formulated with UV-stabilized Titanium Dioxide (TiO2) so frames will not yellow, warp, or corrode.",
  },
  {
    question: "What is the typical turnaround time from site measurement to installation?",
    answer:
      "After laser site measurement by our Chuttugunta technical team, custom fabrication and glazing take 10–14 working days, followed by dust-free, silicone-sealed installation.",
  },
  {
    question: "Can I get wood-finish or charcoal grey uPVC instead of plain white?",
    answer:
      "Absolutely. We offer Architectural White, Charcoal Grey, Walnut Woodgrain, and Golden Oak weather-resistant foil laminations with matching hardware.",
  },
];

export const CUPBOARD_FAQS = [
  {
    question: "What core board materials do you use for modular cupboards?",
    answer:
      "We build with IS:710 Boiling Water Proof (BWP) marine plywood and high-density HDHMR boards — never low-grade particle board — ensuring screw-holding strength and long-term resistance to humidity and termites.",
  },
  {
    question: "Do you build floor-to-ceiling wardrobes with integrated lofts?",
    answer:
      "Yes. All our modular wardrobes are laser-measured to your exact ceiling height with seamless top lofts, concealed hinges, and matching grain alignment across shutters.",
  },
  {
    question: "Which hardware brands and finishes are available?",
    answer:
      "We supply genuine soft-close hinges, tandem drawers, and sliding wardrobe channels from Hettich, Blum, and Ebco, paired with Matte Laminate, High-Gloss Acrylic, Fluted Oak, or PU-lacquered finishes.",
  },
  {
    question: "Do you handle outstation modular cupboard projects outside Vijayawada?",
    answer:
      "Yes. Our team travels across Guntur, Amaravati, Mangalagiri, Tenali, Eluru, Rajahmundry, Machilipatnam, Bhimavaram, and neighboring districts for measurement, delivery, and installation.",
  },
];

export const VIJAYAWADA_AREAS = [
  "Benz Circle",
  "Patamata",
  "Moghalrajpuram",
  "Governorpet",
  "Chuttugunta & Eluru Road",
  "Labbipet",
  "Poranki",
  "Kanuru",
  "Gollapudi",
  "Bhavanipuram",
  "Auto Nagar",
  "Enikepadu",
  "Gunadala",
  "Currency Nagar",
  "Tadepalli",
];

export const OUTSTATION_DISTRICTS = [
  {
    region: "Capital Region & Krishna Belt",
    towns: ["Amaravati", "Mangalagiri", "Guntur", "Tenali", "Nuzvid", "Gudivada", "Machilipatnam"],
    turnaround: "Same-day site measurement • 10–14 day delivery & install",
  },
  {
    region: "Godavari Corridor",
    towns: ["Eluru", "Bhimavaram", "Tadepalligudem", "Tanuku", "Rajahmundry", "Kakinada"],
    turnaround: "Scheduled weekly measurement runs • Dedicated install crew",
  },
  {
    region: "South Coastal & Rayalaseema Villas",
    towns: ["Ongole", "Chirala", "Narasaraopet", "Nellore", "Khammam"],
    turnaround: "Turnkey villa fenestration & full-home wardrobe packages",
  },
];
