export type Tier = "Verified" | "Pro" | "Elite";

export type Artist = {
  id: string;
  name: string;
  genres: string[];
  city: string;
  region: string;
  rating: number;
  reviews: number;
  bookings: number;
  priceFrom: number;
  tier: Tier;
  initials: string;
  gradient: string;
  blurb: string;
};

export const gradients = [
  "from-[#D4AF37] via-[#F4D77A] to-[#8A6A2D]",
  "from-[#8A6A2D] via-[#D4AF37] to-[#E6C76A]",
  "from-[#2B2B2B] via-[#8A6A2D] to-[#D4AF37]",
  "from-[#E6C76A] via-[#D4AF37] to-[#8A6A2D]",
  "from-[#F4D77A] via-[#E6C76A] to-[#8A6A2D]",
  "from-[#1C1C1C] via-[#8A6A2D] to-[#F4D77A]",
  "from-[#D4AF37] via-[#8A6A2D] to-[#2D9CDB]",
  "from-[#2B2B2B] via-[#D4AF37] to-[#E6C76A]",
  "from-[#8A6A2D] via-[#F4D77A] to-[#D4AF37]",
  "from-[#D4AF37] via-[#2B2B2B] to-[#8A6A2D]",
];

export const artists: Artist[] = [
  { id: "a1", name: "Nova Kessler", genres: ["Afrobeat", "Amapiano"], city: "Lagos", region: "Nigeria", rating: 4.9, reviews: 312, bookings: 481, priceFrom: 4500, tier: "Elite", initials: "NK", gradient: gradients[0], blurb: "High-energy Afrobeat sets built for festival mainstages." },
  { id: "a2", name: "Marlow Reyes", genres: ["House", "Techno"], city: "Miami", region: "FL", rating: 4.8, reviews: 276, bookings: 402, priceFrom: 3800, tier: "Elite", initials: "MR", gradient: gradients[1], blurb: "Warehouse-tested techno with a deep house pocket." },
  { id: "a3", name: "Juno Blake", genres: ["R&B", "Soul"], city: "Atlanta", region: "GA", rating: 4.9, reviews: 358, bookings: 519, priceFrom: 5200, tier: "Elite", initials: "JB", gradient: gradients[2], blurb: "Velvet vocals for weddings, galas, and late-night lounges." },
  { id: "a4", name: "Dez Aurelio", genres: ["Latin", "Reggaeton"], city: "Mexico City", region: "MX", rating: 4.7, reviews: 214, bookings: 337, priceFrom: 3200, tier: "Pro", initials: "DA", gradient: gradients[3], blurb: "Bilingual crowd command with a full live percussion section." },
  { id: "a5", name: "Wren Castillo", genres: ["Indie Pop"], city: "Austin", region: "TX", rating: 4.6, reviews: 168, bookings: 241, priceFrom: 2400, tier: "Pro", initials: "WC", gradient: gradients[4], blurb: "Dreamy indie-pop songwriting with a full backing band." },
  { id: "a6", name: "Theo Marchetti", genres: ["Jazz", "Soul"], city: "New York", region: "NY", rating: 4.9, reviews: 289, bookings: 356, priceFrom: 4100, tier: "Elite", initials: "TM", gradient: gradients[5], blurb: "Modern jazz trio available for corporate and private events." },
  { id: "a7", name: "Sable Voss", genres: ["Hip-Hop"], city: "Toronto", region: "ON", rating: 4.7, reviews: 201, bookings: 298, priceFrom: 3600, tier: "Pro", initials: "SV", gradient: gradients[6], blurb: "Chart-adjacent hip-hop with a battle-tested live show." },
  { id: "a8", name: "Priya Anand", genres: ["Pop", "Electronic"], city: "London", region: "UK", rating: 4.8, reviews: 233, bookings: 318, priceFrom: 3900, tier: "Pro", initials: "PA", gradient: gradients[7], blurb: "Electro-pop production with a synced visual show." },
  { id: "a9", name: "Colt Whitfield", genres: ["Country"], city: "Nashville", region: "TN", rating: 4.6, reviews: 176, bookings: 260, priceFrom: 2900, tier: "Pro", initials: "CW", gradient: gradients[8], blurb: "Modern country storytelling built for listening rooms." },
  { id: "a10", name: "Iris Delacroix", genres: ["Techno", "Electronic"], city: "Los Angeles", region: "CA", rating: 4.5, reviews: 142, bookings: 205, priceFrom: 2200, tier: "Verified", initials: "ID", gradient: gradients[9], blurb: "Rising techno selector with a fast-growing residency circuit." },
];

export type ChartSong = {
  rank: number;
  prevRank: number | null;
  title: string;
  artist: string;
  weeks: number;
};

export const chartedSongs: ChartSong[] = [
  { rank: 1, prevRank: 1, title: "Golden Static", artist: "Nova Kessler", weeks: 9 },
  { rank: 2, prevRank: 4, title: "Low Light", artist: "Juno Blake", weeks: 6 },
  { rank: 3, prevRank: 2, title: "Warehouse Prayer", artist: "Marlow Reyes", weeks: 11 },
  { rank: 4, prevRank: 3, title: "Cielo Abierto", artist: "Dez Aurelio", weeks: 8 },
  { rank: 5, prevRank: null, title: "Paper Moons", artist: "Wren Castillo", weeks: 1 },
  { rank: 6, prevRank: 5, title: "Blue Room Standard", artist: "Theo Marchetti", weeks: 14 },
  { rank: 7, prevRank: 9, title: "Corner Store Legend", artist: "Sable Voss", weeks: 4 },
  { rank: 8, prevRank: 6, title: "Static Halo", artist: "Priya Anand", weeks: 7 },
  { rank: 9, prevRank: null, title: "Backroad Weather", artist: "Colt Whitfield", weeks: 1 },
  { rank: 10, prevRank: 8, title: "Concrete Bloom", artist: "Iris Delacroix", weeks: 5 },
];

export type Testimonial = {
  name: string;
  role: string;
  org: string;
  quote: string;
  initials: string;
  gradient: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Marisol Kane",
    role: "Booking Agent",
    org: "Halcyon Talent Group",
    quote:
      "The document portal alone saved us a full-time contracts coordinator. Riders, insurance, and e-signatures all live in one thread with the artist.",
    initials: "MK",
    gradient: gradients[1],
  },
  {
    name: "Theo Marchetti",
    role: "Recording Artist",
    org: "Elite Member",
    quote:
      "I stopped chasing deposits the month I turned on VAB's payment portal. Funds clear before I load in, every time.",
    initials: "TM",
    gradient: gradients[5],
  },
  {
    name: "Priya Anand",
    role: "Recording Artist",
    org: "Pro Member",
    quote:
      "Agents can watch my set reel, check real dates on my calendar, and book a Zoom call without a single back-and-forth email.",
    initials: "PA",
    gradient: gradients[7],
  },
  {
    name: "Dominic Reyes",
    role: "Festival Buyer",
    org: "Apex Live Collective",
    quote:
      "Verified badges aren't cosmetic here — every artist we've booked off the Top Bookings board showed up exactly as advertised.",
    initials: "DR",
    gradient: gradients[3],
  },
];

export type MembershipTier = {
  name: Tier;
  price: string;
  cadence: string;
  tagline: string;
  featured?: boolean;
  features: string[];
};

export const membershipTiers: MembershipTier[] = [
  {
    name: "Verified",
    price: "$0",
    cadence: "forever",
    tagline: "Get discovered and start booking.",
    features: [
      "Verified profile badge",
      "Music & video showcase",
      "Bio, location & availability calendar",
      "Inbox messaging with agents",
      "Standard payment portal",
    ],
  },
  {
    name: "Pro",
    price: "$39",
    cadence: "per month",
    tagline: "For working artists booking every month.",
    featured: true,
    features: [
      "Everything in Verified",
      "Priority placement in Listings",
      "Built-in Zoom consultations",
      "Ryder booking engine automation",
      "Document Portal e-signatures",
      "Booking analytics & to-do schedule",
    ],
  },
  {
    name: "Elite",
    price: "$129",
    cadence: "per month",
    tagline: "For touring acts and full-time agencies.",
    features: [
      "Everything in Pro",
      "Eligible for VAB Top Bookings charts",
      "Dedicated booking concierge",
      "Same-day payout terms",
      "Multi-artist roster management",
      "Charted Songs submission priority",
    ],
  },
];
