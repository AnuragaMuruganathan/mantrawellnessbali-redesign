import type { PicKey } from "@/components/Pic";

export const LINKS = {
  bookRooms: "https://mantrawellnessbali.reserveonline.id/book/1017",
  whatsapp: "https://wa.me/6281717777361",
  whatsappClass: "https://wa.me/6281717777361?text=Hi%20Mantra%2C%20I%27d%20like%20to%20book%20a%20class",
  whatsappRecovery: "https://wa.me/6281717777361?text=Hi%20Mantra%2C%20I%27d%20like%20to%20book%20a%20recovery%20session",
  whatsappRetreat: "https://wa.me/6281717777361?text=Hi%20Mantra%2C%20I%27d%20like%20to%20ask%20about%20a%20retreat",
  whatsappHost: "https://wa.me/6281717777361?text=Hi%20Mantra%2C%20I%27d%20like%20to%20host%20a%20retreat%20at%20Mantra%20Wellness%20Bali",
  whatsappFusion: "https://wa.me/6281717777361?text=Hi%20Mantra%2C%20I%27d%20like%20to%20book%20the%20Wellness%20Fusion%20package",
  offerSurf: "https://s.id/mwb-surf-web",
  offerEndYear: "https://reserveonline.id/s/6AD0992",
  appIos: "https://s.id/mwb-i-web",
  appAndroid: "https://s.id/mwb-a-web",
  maps: "https://maps.app.goo.gl/Vu2Wg8yvSS1sHhcy6",
  phoneMain: "tel:+6281717777361",
  phoneOffice: "tel:+623616209771",
  email: "mailto:hello@mantrawellnessbali.com",
  instagram: "https://www.instagram.com/mantrawellness.bali",
  tiktok: "https://www.tiktok.com/@mantrawellness_bali",
  youtube: "https://www.youtube.com/@MantraWellness10",
  linkedin: "https://www.linkedin.com/company/mantra-wellness-bali/",
};

export const NAV = [
  { id: "about", label: "About" },
  { id: "suites", label: "Suites" },
  { id: "movement", label: "Movement" },
  { id: "recovery", label: "Recovery" },
  { id: "retreats", label: "Retreats" },
  { id: "offers", label: "Offers" },
  { id: "cafe", label: "Cafe" },
  { id: "contact", label: "Contact" },
];

export const HERO_SLIDES: { k: PicKey; alt: string; pos?: string }[] = [
  { k: "hero-pool", alt: "The lotus pool in the Mantra Wellness garden", pos: "50% 60%" },
  { k: "hero-shala", alt: "Yoga class inside the bamboo shala", pos: "50% 55%" },
  { k: "hero-garden", alt: "Sun loungers by the pool among palms", pos: "50% 55%" },
  { k: "hero-dome", alt: "The bamboo dome shala lit at night", pos: "50% 45%" },
];

export const PILLARS = [
  { icon: "yoga_session", t: "Nature-infused serenity", d: "Bamboo design in Uluwatu’s raw landscape." },
  { icon: "pilates_studio", t: "Life-changing journeys", d: "Sunrise Pilates to sound healing under the stars." },
  { icon: "concierge", t: "Wisdom meets warmth", d: "Handpicked teachers and caring, intuitive staff." },
  { icon: "healthy_cafebar", t: "Shared growth", d: "Drum circles by the pool and a community that lasts." },
];

export type Suite = { name: string; specs: string; price: string; k: PicKey; alt: string };
export const SUITES: Suite[] = [
  { name: "Suite Pool View", specs: "32 sqm, queen bed, 2 guests", price: "From IDR 1,700K", k: "suite-pool", alt: "Suite Pool View bedroom with blue linen" },
  { name: "Suite Garden View", specs: "Queen bed, 2 guests", price: "From IDR 1,700K", k: "suite-garden", alt: "Suite Garden View bedroom with green cushion" },
  { name: "Garden View Corner", specs: "30 sqm, queen bed, 2 guests", price: "From IDR 1,632K", k: "suite-corner", alt: "Suite Garden View Corner with wooden wardrobe" },
  { name: "Suite Jungle View", specs: "32 sqm, king bed, 2 guests", price: "Check rates", k: "suite-jungle", alt: "Suite Jungle View bedroom with arched mirror" },
];

export const REASONS = ["Uluwatu sanctuary", "Home comforts", "World-class wellness", "Like-minded community", "Nourish mind and body", "Free buggy to Padang Padang"];

export const AMENITIES = [
  ["dry_sauna", "Dry sauna"],
  ["cold_plunge", "Cold plunge"],
  ["pilates_studio", "Pilates studio"],
  ["yoga_session", "Yoga sessions"],
  ["spa_massage", "Spa and massage"],
  ["healthy_cafebar", "Healthy cafe and juice bar"],
  ["coworking_space", "Co-working space"],
  ["room_service", "Room service"],
  ["shuttle", "Shuttle buggy"],
  ["airport_transfer", "Airport transfer"],
  ["concierge", "Concierge"],
  ["laundry_service", "Laundry service"],
  ["safety_box", "Safety box"],
  ["wifi_ac", "Wi-Fi and AC"],
  ["housekeeping", "Daily housekeeping"],
] as const;

export const MOVEMENT = {
  pilates: {
    label: "Pilates",
    mantra: "I am unstoppable",
    line: "Reformer sessions that build strength, alignment and control.",
    classes: [
      ["Reformer Pilates", "IDR 250K"],
      ["Pilates with recovery, day pass", "1 day"],
      ["Class packs", "5, 10 or 20"],
    ],
    main: { k: "move-studio" as PicKey, alt: "Reformer Pilates studio with garden windows" },
    side: { k: "move-reformer" as PicKey, alt: "Guests in a reformer Pilates class" },
    teacher: { k: "teacher-gio" as PicKey, name: "Giovanna", role: "Pilates teacher", line: "Certified Mat and Reformer instructor from Italy." },
  },
  yoga: {
    label: "Yoga",
    mantra: "I am blissful",
    line: "A Balinese bamboo shala for every level, morning and evening.",
    classes: [
      ["Yin yoga and mindfulness", "IDR 200K"],
      ["Breathwork", "IDR 300K"],
      ["Weekly or monthly", "7 or 28 classes"],
    ],
    main: { k: "move-shala" as PicKey, alt: "Yoga practice under the bamboo arches" },
    side: { k: "move-yoga" as PicKey, alt: "Backbend on a yoga mat in the shala" },
    teacher: { k: "teacher-komang" as PicKey, name: "Komang Sudana", role: "Yoga teacher", line: "Guides grounded, mindful practice in the shala." },
  },
};

export const PASSES = [
  ["Evening recovery session", "IDR 150K"],
  ["Recovery day pass", "All facilities"],
  ["Monthly recovery", "28 days"],
  ["Session packs", "5, 10 or 20"],
  ["Private contrast therapy", "On request"],
];

export type Retreat = { name: string; rate: string; k: PicKey; alt: string; line: string; incl: string[] };
export const RETREATS: Retreat[] = [
  {
    name: "Find your zen",
    rate: "USD 270",
    k: "ret-zen",
    alt: "Downward dog in the bamboo shala",
    line: "Yoga and meditation with daily massages and a personal wellness plan.",
    incl: ["Unlimited daily yoga, meditation and recovery", "Private yoga session", "Five massage or beauty treatments", "Uluwatu Temple sunset and Balinese dance", "Airport transfers and welcome pack"],
  },
  {
    name: "Tropical tone",
    rate: "USD 280",
    k: "ret-tone",
    alt: "Reformer Pilates stretch",
    line: "Reformer Pilates and recovery between lush jungle and pristine beaches.",
    incl: ["Orientation and Pilates assessment", "Private reformer class", "Unlimited reformer sessions", "Recovery facilities access", "Airport transfers and welcome pack"],
  },
  {
    name: "Surf and soul",
    rate: "USD 362",
    k: "ret-surf",
    alt: "Surfer riding a turquoise wave",
    line: "Deepen your yoga and ride Uluwatu’s world-famous breaks.",
    incl: ["Four private surf lessons", "Daily yoga classes", "Daily massage or beauty treatment", "Private ensuite accommodation", "Airport transfers and welcome pack"],
  },
  {
    name: "Radiant renewal",
    rate: "USD 316",
    k: "ret-radiant",
    alt: "Meditation in the bamboo shala",
    line: "Healing and recovery shaped around you.",
    incl: ["Daily yoga and recovery access", "Three holistic healing experiences", "Reiki, Ayurveda or Balinese healing", "Personal wellness consultation", "Airport transfers and welcome pack"],
  },
  {
    name: "Bali bliss",
    rate: "USD 350",
    k: "ret-bliss",
    alt: "Guest relaxing above the jungle",
    line: "Seven days of culture, waterfalls and rice terraces.",
    incl: ["Waterfall or volcano hike", "Tirta Empul water temple", "Sound healing journey", "Cooking or jewellery class", "One private surf lesson"],
  },
  {
    name: "Pure reset detox",
    rate: "USD 301",
    k: "ret-reset",
    alt: "Tree pose in the jungle",
    line: "Purify the body and clear the mind, naturally.",
    incl: ["Nutrition expert consultation", "Three-day juice cleanse", "Two lymphatic detox massages", "One colonic treatment", "Custom detox programme"],
  },
];

export const OFFERS = [
  {
    name: "Surf and relax",
    when: "Until 31 December 2026",
    line: "Four days of private surf lessons and daily yoga or Pilates.",
    incl: "Suite stay, breakfast, set lunch, airport pick-up",
    k: "offer-surf" as PicKey,
    alt: "Surfer walking past the pool and signposts",
    href: LINKS.offerSurf,
    fit: "cover" as const,
  },
  {
    name: "Wellness fusion",
    when: "Day package",
    line: "Yoga or Pilates, a 90-minute massage, then full recovery access.",
    incl: "Herbal drink, fruit platter, Mantra tote bag",
    k: "offer-fusion" as PicKey,
    alt: "Pilates, massage and yoga collage",
    href: LINKS.whatsappFusion,
    fit: "cover" as const,
  },
  {
    name: "End year retreat",
    when: "23 Dec 2026 to 3 Jan 2027",
    line: "Four days, three nights to rest deeply before the new year.",
    incl: "Daily yoga, massage, Kecak sunset tour, airport pick-up",
    k: "offer-endyear" as PicKey,
    alt: "End Year Retreat poster with the bamboo dome",
    href: LINKS.offerEndYear,
    fit: "cover" as const,
  },
];

export const FAQ = [
  { q: "Where is Mantra Wellness Bali?", a: "In Pecatu, Uluwatu, close to Padang Padang, Suluban, Dreamland and Bingin beaches, about 60 minutes from the airport." },
  { q: "Can I join without staying?", a: "Yes. Classes and recovery are open to day guests, subject to availability. Book on WhatsApp." },
  { q: "Are classes for beginners?", a: "Yes. Every programme and facility is designed for all levels." },
  { q: "Is the hotel family-friendly?", a: "Mantra is for adults and couples. Children and pets are not allowed, to keep it calm." },
  { q: "Do you have a sauna and cold plunge?", a: "Yes. Sauna and cold plunge are at the heart of the Mantra recovery experience." },
  { q: "How many rooms are there?", a: "Twelve rooms across three views: pool, garden and jungle." },
  { q: "Is there transport to the main street?", a: "Yes, a free buggy shuttle runs to the main street during set hours." },
];
