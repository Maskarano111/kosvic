export type ServiceName =
  | 'Weddings'
  | 'Balloon Decor'
  | 'Birthday Parties'
  | 'Baby Christening'
  | 'Corporate Events'
  | 'Home Decor & Florals';

export type GalleryCategory =
  | 'All'
  | 'Weddings'
  | 'Balloon Decor'
  | 'Birthdays'
  | 'Christenings'
  | 'Corporate'
  | 'Florals';

export interface ServiceItem {
  id: string;
  title: ServiceName;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  location: string;
  guests: string;
  caption: string;
  image: string;
  imageAlt: string;
  focalClass?: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  event: string;
  location: string;
  quote: string;
  rating: number;
}

export const EVENT_IMAGES = {
  heroBanquet: '/src/assets/images/hero_candlelit_banquet_1798543257600.jpg',
  weddingCanopy: '/src/assets/images/service_wedding_canopy_1798543259374.jpg',
  balloonDecor: '/src/assets/images/service_balloon_decor_1798543261841.jpg',
  birthdayParty: '/src/assets/images/service_birthday_party_1798543258427.jpg',
  babyChristening: '/src/assets/images/service_baby_christening_1798543258722.jpg',
  homeFlorals: '/src/assets/images/service_home_florals_1798543258343.jpg',
} as const;

export const CONTACT_INFO = {
  brandName: 'Event By Koosvic',
  tagline: 'Make Your Next Event Unforgettable with Koosvic!',
  whatsappInternational: '233242326069',
  primaryPhoneDisplay: '0242326069',
  primaryPhoneTel: '+233242326069',
  secondaryPhoneDisplay: '0598857279',
  secondaryPhoneTel: '+233598857279',
  socialHandle: '@event_by_koosvic',
  location: 'Accra, Ghana — Serving Nationwide',
} as const;

export const SERVICE_NAMES: ServiceName[] = [
  'Weddings',
  'Balloon Decor',
  'Birthday Parties',
  'Baby Christening',
  'Corporate Events',
  'Home Decor & Florals',
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'weddings',
    title: 'Weddings',
    subtitle: 'Ceremony & Reception',
    description:
      'Dramatic silk drapery canopies, crystal chandeliers, lush floral aisles, and candlelit reception tablescapes tailored to your love story.',
    image: EVENT_IMAGES.weddingCanopy,
    imageAlt: 'Outdoor luxury wedding ceremony with draped crimson canopy, crystal chandelier, and floral aisle',
    imagePosition: 'object-center',
  },
  {
    id: 'balloon-decor',
    title: 'Balloon Decor',
    subtitle: 'Organic Arches & Backdrops',
    description:
      'Sculptural organic balloon garlands in custom matte, metallic, and blush palettes paired with boxwood walls, hoop frames, and custom signage.',
    image: EVENT_IMAGES.balloonDecor,
    imageAlt: 'Organic champagne gold, ivory, and blush balloon garland framing a lush boxwood greenery wall',
    imagePosition: 'object-center',
  },
  {
    id: 'birthday-parties',
    title: 'Birthday Parties',
    subtitle: 'Milestone Soirees',
    description:
      'Chic milestone dinners and private lounges styled with warm taper candles, gold chargers, floating silk balloons, and bespoke cake vignettes.',
    image: EVENT_IMAGES.birthdayParty,
    imageAlt: 'Candlelit milestone birthday dinner table with gold tableware, champagne balloons, and floral cake',
    imagePosition: 'object-center',
  },
  {
    id: 'baby-christening',
    title: 'Baby Christening',
    subtitle: 'Intimate Naming & Dedication',
    description:
      'Serene ivory, soft cream, and champagne styling featuring draped ceremony arches, delicate white roses, welcome boards, and dessert tables.',
    image: EVENT_IMAGES.babyChristening,
    imageAlt: 'Sunlit cream and champagne baby christening styling with draped fabric arch, white roses, and welcome sign',
    imagePosition: 'object-center',
  },
  {
    id: 'corporate-events',
    title: 'Corporate Events',
    subtitle: 'Galas & Executive Dinners',
    description:
      'Upscale gala dining halls, warm architectural uplighting, fairy-lit ceilings, and immaculate table styling for product launches and award nights.',
    image: EVENT_IMAGES.heroBanquet,
    imageAlt: 'Grand upscale corporate gala banquet hall with twinkling fairy light canopy and gold-set tables',
    imagePosition: 'object-[50%_24%]',
  },
  {
    id: 'home-decor-florals',
    title: 'Home Decor & Florals',
    subtitle: 'Bespoke Botanical Artistry',
    description:
      'Hand-arranged fresh floral centerpieces in crimson roses, blush peonies, orchids, and cascading greenery for private residences and dinner hosts.',
    image: EVENT_IMAGES.homeFlorals,
    imageAlt: 'Lush fresh floral centerpiece of crimson roses, blush peonies, and orchids in a hammered gold bowl',
    imagePosition: 'object-center',
  },
];

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Weddings',
  'Balloon Decor',
  'Birthdays',
  'Christenings',
  'Corporate',
  'Florals',
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-wedding-canopy',
    title: 'Crimson Silk Garden Pavilion',
    category: 'Weddings',
    location: 'Aburi Botanical Gardens',
    guests: '220 Guests',
    caption:
      'Billowing deep burgundy silk drapery suspended beneath a tiered crystal chandelier with gold-pedestal rose arrangements lining the white aisle.',
    image: EVENT_IMAGES.weddingCanopy,
    imageAlt: 'Outdoor luxury wedding pavilion with burgundy canopy and crystal chandelier',
    focalClass: 'object-center',
  },
  {
    id: 'g-corporate-gala',
    title: 'Golden Fairy-Light Executive Gala',
    category: 'Corporate',
    location: 'Airport Residential, Accra',
    guests: '180 Guests',
    caption:
      'Full hall ceiling canopy of warm twinkling fairy lights above ivory-draped banquet tables with brass candelabras and gleaming gold charger plates.',
    image: EVENT_IMAGES.heroBanquet,
    imageAlt: 'Grand candlelit corporate gala dining hall under warm fairy lights',
    focalClass: 'object-[50%_20%]',
  },
  {
    id: 'g-balloon-hoop',
    title: 'Champagne & Blush Boxwood Arch',
    category: 'Balloon Decor',
    location: 'East Legon Lounge',
    guests: '90 Guests',
    caption:
      'Double-stuffed champagne gold, pearl ivory, and soft blush organic balloon garland woven with pampas and eucalyptus over a dark boxwood backdrop.',
    image: EVENT_IMAGES.balloonDecor,
    imageAlt: 'Champagne gold and blush organic balloon arch on a boxwood greenery wall',
    focalClass: 'object-center',
  },
  {
    id: 'g-birthday-soiree',
    title: 'Candlelit 40th Milestone Dinner',
    category: 'Birthdays',
    location: 'Cantonments Private Residence',
    guests: '45 Guests',
    caption:
      'Intimate long-table birthday dining with warm glowing taper candles, blush garden rose runners, gold flatware, and floating pearl-gold balloon clusters.',
    image: EVENT_IMAGES.birthdayParty,
    imageAlt: 'Candlelit milestone birthday dinner table with gold cutlery and floating balloons',
    focalClass: 'object-center',
  },
  {
    id: 'g-christening-conservatory',
    title: 'Ivory Conservatory Christening',
    category: 'Christenings',
    location: 'Roman Ridge Conservatory',
    guests: '65 Guests',
    caption:
      'Airy sunlit naming celebration dressed in champagne chiffon drapery, white garden roses, baby’s breath, a gold-rimmed arched welcome board, and tiered dessert display.',
    image: EVENT_IMAGES.babyChristening,
    imageAlt: 'Sunlit baby christening celebration setup in soft cream and white',
    focalClass: 'object-center',
  },
  {
    id: 'g-floral-compote',
    title: 'Velvet Crimson Dining Centerpiece',
    category: 'Florals',
    location: 'Trasacco Valley Villa',
    guests: 'Private Residence',
    caption:
      'Sculptural fresh floral centerpiece blending deep red garden roses, blush peonies, white phalaenopsis orchids, and trailing eucalyptus in hammered antique gold.',
    image: EVENT_IMAGES.homeFlorals,
    imageAlt: 'Fresh floral centerpiece with crimson roses and orchids in a hammered gold bowl',
    focalClass: 'object-center',
  },
  {
    id: 'g-wedding-aisle',
    title: 'Golden Hour Floral Aisle Detail',
    category: 'Weddings',
    location: 'Labadi Beach Terrace',
    guests: '260 Guests',
    caption:
      'Closer view of the ceremony walkway lined with white orchids, crimson velvet roses, hurricane pillar candles, and ornate carved gold plinths.',
    image: EVENT_IMAGES.weddingCanopy,
    imageAlt: 'Close-up of white and crimson floral arrangements on gold pedestals along a wedding aisle',
    focalClass: 'object-[50%_82%] scale-[1.28]',
  },
  {
    id: 'g-corporate-tablescape',
    title: 'Brass Candelabra Banquet Setting',
    category: 'Corporate',
    location: 'Osu Diplomatic Ballroom',
    guests: '150 Guests',
    caption:
      'Detail of our black-tie dinner place settings featuring scalloped gold chargers, crystal stemware, printed menus, and towering five-arm brass candelabras.',
    image: EVENT_IMAGES.heroBanquet,
    imageAlt: 'Close-up of gold charger plates, crystal glasses, and brass candelabras at a luxury banquet',
    focalClass: 'object-[50%_86%] scale-[1.25]',
  },
  {
    id: 'g-balloon-botanical',
    title: 'Sculptural Gold & Pampas Garland',
    category: 'Balloon Decor',
    location: 'Ridge Event Atelier',
    guests: '110 Guests',
    caption:
      'Organic cluster detailing combining chrome champagne spheres, matte blush accents, dried pampas plumes, and fresh eucalyptus tucked seamlessly into the arch.',
    image: EVENT_IMAGES.balloonDecor,
    imageAlt: 'Detail of champagne gold and blush balloon cluster accented with pampas and greenery',
    focalClass: 'object-[78%_30%] scale-[1.32]',
  },
  {
    id: 'g-birthday-cake',
    title: 'Gold Leaf Cake & Fairy-Light Alcove',
    category: 'Birthdays',
    location: 'Airport Hills Estate',
    guests: '60 Guests',
    caption:
      'Two-tier buttercream celebration cake finished in edible gold leaf and fresh blush roses displayed on a marble pedestal beside cascading warm fairy lights.',
    image: EVENT_IMAGES.birthdayParty,
    imageAlt: 'Two-tier white celebration cake with gold leaf and blush roses beside warm fairy lights',
    focalClass: 'object-[16%_62%] scale-[1.35]',
  },
  {
    id: 'g-christening-sweets',
    title: 'Champagne Dessert & Floral Display',
    category: 'Christenings',
    location: 'Dzorwulu Garden Suite',
    guests: '80 Guests',
    caption:
      'Linen-dressed patisserie table showcasing gold-rimmed mirrored trays, delicate white rose pillars, and a three-tier dedication cake bathed in morning sunlight.',
    image: EVENT_IMAGES.babyChristening,
    imageAlt: 'Christening white linen dessert table with gold trays and floral tiered cake',
    focalClass: 'object-[84%_58%] scale-[1.32]',
  },
  {
    id: 'g-floral-blooms',
    title: 'Peony, Orchid & Taper Candle Study',
    category: 'Florals',
    location: 'East Legon Residence',
    guests: 'Home Styling',
    caption:
      'Macro botanical study pairing soft peach ranunculus, blush peonies, and warm beeswax tapers in slim brushed-brass candlesticks over raw cream linen.',
    image: EVENT_IMAGES.homeFlorals,
    imageAlt: 'Close-up of blush peonies, crimson roses, white orchids, and brass candlesticks',
    focalClass: 'object-[56%_45%] scale-[1.3]',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't-1',
    name: 'Abena & Kwame Mensah',
    event: 'Traditional & White Wedding',
    location: 'Aburi Gardens',
    quote:
      'Koosvic turned an open garden lawn into a crimson-and-gold dreamscape. Every chandelier, floral pedestal, and candle was in place two hours ahead of schedule—our guests are still talking about the aisle.',
    rating: 5,
  },
  {
    id: 't-2',
    name: 'Nana Ama Boateng',
    event: '40th Milestone Dinner & Balloon Styling',
    location: 'Cantonments, Accra',
    quote:
      'From the organic champagne balloon installation to the warm taper-lit table settings, the attention to detail felt effortless and deeply personal. They listened to every color note and exceeded it.',
    rating: 5,
  },
  {
    id: 't-3',
    name: 'Daniel Osei-Tutu',
    event: 'Annual Executive Gala',
    location: 'Airport Residential',
    quote:
      'Punctual, calm under pressure, and unmatched taste. Event By Koosvic transformed our corporate awards banquet for 180 executives into the finest room our board has ever hosted.',
    rating: 5,
  },
];
