export interface AmenityItem {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  icon: 'mountain' | 'utensils' | 'trees' | 'shield' | 'wind' | 'concierge';
  highlights: string[];
  timings: string;
}

export interface MealPlanOption {
  id: 'ep' | 'cp' | 'map';
  code: string;
  name: string;
  description: string;
  perNightDelta: number;
}

export interface RoomItem {
  id: string;
  slug: string;
  tier: string;
  category: 'signature' | 'garden';
  title: string;
  tagline: string;
  description: string;
  longDescription: string;
  pricePerNight: number;
  price: string;
  size: string;
  bed: string;
  view: string;
  maxAdults: number;
  maxChildren: number;
  inventoryCount: number;
  image: string;
  gallery: string[];
  specs: {
    label: string;
    icon: 'size' | 'bed' | 'view' | 'feature';
  }[];
  inRoomFeatures: string[];
  cancellationPolicy: string;
  reverse?: boolean;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: 'Architecture' | 'Interiors' | 'Himalayan Vistas' | 'Dining & Rituals';
  locationTag: string;
  span?: 'hero' | 'normal';
}

export interface BookingAddon {
  id: string;
  title: string;
  description: string;
  price: number;
  pricingMode: 'per-stay' | 'per-guest';
  badge: string;
}

export interface StoryBeat {
  id: string;
  chapter: string;
  title: string;
  body: string;
  image: string;
  focalCaption: string;
}

export const PROPERTY_CONFIG = {
  brand: 'PANAAH',
  subtitle: 'A Transcendent Himalayan Escape',
  locationShort: 'MANALI, INDIA',
  coordinatesDisplay: '32.2396° N, 77.1887° E',
  elevationDisplay: 'ELEV. 2,050M',
  addressLines: ['Manali, Himachal Pradesh', 'India 175131'],
  phone: '+91 98765 43210',
  whatsappDigits: '919876543210',
  email: 'reservations@panaah.com',
  checkInTime: '2:00 PM onwards',
  checkOutTime: '11:00 AM',
  mapsPinUrl: 'https://maps.app.goo.gl/hoMCtGiDqk9jMxjw5',
  mapsEmbedQuery: 'Panaah+Manali+Himachal+Pradesh',
};

export const HERO_SLIDES = [
  {
    src: '/images/DSC_2564.jpg',
    alt: 'Three-story hand-carved timber chalet at Panaah Manali under crisp alpine skies',
    code: '01 / 2,050M ALPINE ESTATE',
  },
  {
    src: '/images/DSC_2484.jpg',
    alt: 'Coffered timber Studio Suite bedroom with corner balcony windows at Panaah Manali',
    code: '02 / TIMBER SANCTUARY',
  },
  {
    src: '/images/DSC_2409.jpg',
    alt: 'Steaming morning Himalayan tea beside sunlit wooden balcony in Manali',
    code: '03 / MORNING KAHWA RITUAL',
  },
];

export const STORY_STATS = [
  { value: '2024', label: 'ESTABLISHED' },
  { value: '12+', label: 'LUXURY ROOMS' },
  { value: '5 ★', label: 'SERVICE RATING' },
  { value: '360°', label: 'MOUNTAIN VIEW' },
];

export const STORY_BEATS: StoryBeat[] = [
  {
    id: 'refuge',
    chapter: 'CHAPTER 01',
    title: 'The Meaning of Panaah',
    body: 'In Hindi and Urdu, "Panaah" translates to refuge or shelter. Set above the bustle of Manali amid cedar forests and snow-draped ridgelines, the estate was conceived as a hushed sanctuary where mountain silence sets the cadence of every hour.',
    image: '/images/DSC_2387.jpg',
    focalCaption: 'Hand-planed honey pine A-frame ceiling framing emerald mountain slopes',
  },
  {
    id: 'craft',
    chapter: 'CHAPTER 02',
    title: 'Crafted in Local Cedar & Stone',
    body: 'Inspired by traditional Kath-Kuni Himachali architecture, our halls combine interlocking deodar timber, hand-dressed Kullu slate, and warm brass sconces—honoring mountain heritage while delivering modern acoustic and thermal warmth.',
    image: '/images/DSC_2564.jpg',
    focalCaption: 'Traditional three-tier carved timber balconies beneath alpine clouds',
  },
  {
    id: 'rituals',
    chapter: 'CHAPTER 03',
    title: 'Unrushed Alpine Rituals',
    body: 'Mornings begin with saffron-kissed Kashmiri Kahwa on sun-warmed balconies; evenings gather around pine-scented bonfires under crisp high-altitude stars. Every stay is tailored around stillness, privacy, and heartfelt local hospitality.',
    image: '/images/DSC_2409.jpg',
    focalCaption: 'Steaming morning Kahwa served in the sunlit veranda alcove',
  },
];

export const AMENITIES: AmenityItem[] = [
  {
    id: 'mountain-views',
    number: '01',
    title: 'Mountain Views',
    tagline: 'Unbroken 360° Himalayan Horizons',
    description:
      'Wake up to breathtaking 360-degree panoramas of the Himalayan peaks and verdant valleys stretching infinitely to the horizon.',
    image: '/images/suite-balcony.jpg',
    icon: 'mountain',
    highlights: [
      'East-facing sunrise decks & west-facing alpenglow terraces',
      'Stargazing telescope & woollen throws available nightly',
      'Private valley-facing sit-outs in signature suites',
    ],
    timings: 'All Day · Best Alpenglow 5:45 PM – 6:30 PM',
  },
  {
    id: 'gourmet-dining',
    number: '02',
    title: 'Gourmet Dining',
    tagline: 'Mountain Hearth & Artisanal Flavors',
    description:
      'Savor authentic Himachali cuisine and international favorites, thoughtfully prepared by our skilled culinary team using fresh local ingredients.',
    image: '/images/DSC_2498.jpg',
    icon: 'utensils',
    highlights: [
      'Traditional Himachali Siddu, Madra & curated Dham tasting menus',
      'Pure Vegetarian, Jain & bespoke allergy-conscious kitchens',
      'In-suite breakfast trays & private candlelit garden dining',
    ],
    timings: 'Breakfast 7:30 AM – 10:30 AM · Dinner 7:00 PM – 10:30 PM',
  },
  {
    id: 'garden-retreat',
    number: '03',
    title: 'Garden Retreat',
    tagline: 'Manicured Alpine Flora & Stone Walks',
    description:
      'Meander through our beautifully landscaped gardens, featuring local flora and tranquil seating areas designed for peaceful reflection.',
    image: '/images/DSC_2564.jpg',
    icon: 'trees',
    highlights: [
      'Stone-laid walking paths framed by apple trees & mountain herbs',
      'Private bonfire pit with acoustic evenings on request',
      'Morning yoga & guided breathwork mats on the upper lawn',
    ],
    timings: 'Open 6:00 AM – 10:30 PM · Bonfire 7:00 PM onwards',
  },
  {
    id: 'private-parking',
    number: '04',
    title: 'Private Parking',
    tagline: 'Gated Estate Access & Transfers',
    description:
      'Complimentary, highly secure parking facilities for our guests, ensuring complete peace of mind throughout your entire mountain stay.',
    image: '/images/DSC_2350.jpg',
    icon: 'shield',
    highlights: [
      '24/7 guarded gated compound with wide SUV turning radius',
      'Dedicated chauffeur rest quarters & luggage assistance',
      'On-request 4×4 transfers from Bhuntar Airport & Manali Volvo stand',
    ],
    timings: '24/7 Valet & Security Coverage',
  },
  {
    id: 'fresh-alpine-air',
    number: '05',
    title: 'Fresh Alpine Air',
    tagline: '2,050m Elevation Sanctuary Microclimate',
    description:
      'Breathe in the pristine, unpolluted mountain air of Manali, celebrated for its deeply therapeutic and rejuvenating qualities.',
    image: '/images/DSC_2409.jpg',
    icon: 'wind',
    highlights: [
      'Surrounded by protected deodar cedar groves away from highway traffic',
      'Cross-ventilated heritage windows paired with winter hydronic warmth',
      'Guided sunrise forest walks with local naturalists',
    ],
    timings: 'Guided Forest Walks · 7:00 AM Daily',
  },
  {
    id: 'concierge',
    number: '06',
    title: '24/7 Concierge',
    tagline: 'Bespoke Himalayan Itineraries',
    description:
      'Our dedicated team works around the clock to craft every detail of your itinerary, from private excursions to bespoke dining.',
    image: '/images/DSC_2484.jpg',
    icon: 'concierge',
    highlights: [
      'Curated day trips to Atal Tunnel, Sissu, Solang & Naggar Castle',
      'Celebration & honeymoon floral suite styling',
      'Direct WhatsApp & in-villa host support around the clock',
    ],
    timings: '24 Hours · Dedicated Villa Host',
  },
];

export const MEAL_PLANS: MealPlanOption[] = [
  {
    id: 'ep',
    code: 'EP',
    name: 'Room Only',
    description: 'Includes welcome Himalayan Kahwa & estate access.',
    perNightDelta: 0,
  },
  {
    id: 'cp',
    code: 'CP',
    name: 'Bed & Breakfast',
    description: 'Artisanal Himachali & continental breakfast for all guests.',
    perNightDelta: 1500,
  },
  {
    id: 'map',
    code: 'MAP',
    name: 'Half-Board (Breakfast + Dinner)',
    description: 'Daily breakfast plus 3-course curated mountain dinner.',
    perNightDelta: 3600,
  },
];

export const ROOMS: RoomItem[] = [
  {
    id: 'studio-suites',
    slug: 'studio-suites',
    tier: 'SIGNATURE SUITE',
    category: 'signature',
    title: 'Studio Suites',
    tagline: 'Expansive corner sanctuary with private Himalayan panorama balcony',
    description:
      'Our signature studio suite offering panoramic views of the Himalayan peaks, featuring a private balcony, plush king bed, and warm timber-inspired decor.',
    longDescription:
      'Positioned on the upper cedar level for uninterrupted sightlines across the Kullu–Manali valley, our Studio Suites pair handcrafted deodar joinery with plush organic linens, a dedicated sunset reading alcove, and glass doors opening onto your private timber balcony.',
    pricePerNight: 4500,
    price: 'From ₹4,500 / night',
    size: '45 m²',
    bed: 'King Bed',
    view: 'Valley View',
    maxAdults: 3,
    maxChildren: 1,
    inventoryCount: 4,
    image: '/images/DSC_2484.jpg',
    gallery: ['/images/DSC_2484.jpg', '/images/DSC_2350.jpg', '/images/DSC_2446.jpg'],
    specs: [
      { label: '45 m²', icon: 'size' },
      { label: 'King Bed', icon: 'bed' },
      { label: 'Valley View', icon: 'view' },
      { label: 'Private Balcony', icon: 'feature' },
    ],
    inRoomFeatures: [
      'Private furnished timber balcony with valley views',
      'Climate-controlled heating & heated bathroom floors',
      'Handwoven Kullu wool throws & organic cotton bedding',
      'Artisanal tea & French-press coffee bar',
      'High-speed Wi-Fi & 55" smart entertainment display',
      'Rain shower with botanical bath apothecary',
    ],
    cancellationPolicy: 'Free cancellation up to 7 days prior to check-in',
    reverse: false,
  },
  {
    id: 'garden-suite',
    slug: 'garden-suite',
    tier: 'GARDEN RETREAT',
    category: 'garden',
    title: 'Garden Suite',
    tagline: 'Serene timber-lined sanctuary opening toward alpine lawns & orchard greens',
    description:
      'A peaceful suite overlooking our landscaped gardens and orchard trees, designed for guests seeking quiet comfort surrounded by Himalayan nature.',
    longDescription:
      'Step into warm hardwood interiors framed by crimson drapes and wide picture windows overlooking our sunlit orchard veranda. Designed for slow mornings and effortless indoor-outdoor living, the Garden Suite surrounds you with pine fragrance and birdsong.',
    pricePerNight: 3000,
    price: 'From ₹3,000 / night',
    size: '38 m²',
    bed: 'Queen Bed',
    view: 'Garden View',
    maxAdults: 2,
    maxChildren: 1,
    inventoryCount: 4,
    image: '/images/DSC_2348.jpg',
    gallery: ['/images/DSC_2348.jpg', '/images/DSC_2350.jpg', '/images/DSC_2426.jpg'],
    specs: [
      { label: '38 m²', icon: 'size' },
      { label: 'Queen Bed', icon: 'bed' },
      { label: 'Garden View', icon: 'view' },
      { label: 'Veranda Alcove', icon: 'feature' },
    ],
    inRoomFeatures: [
      'Sunlit corner veranda seating facing orchard flora',
      'Plush queen bed with down & hypoallergenic pillows',
      'Ambient brass wall sconces & pitched cedar ceiling',
      'Curated tea & morning pastry tray option',
      'Complimentary high-speed Wi-Fi & safe deposit',
      'Walk-in stone shower with herbal bath essentials',
    ],
    cancellationPolicy: 'Free cancellation up to 7 days prior to check-in',
    reverse: true,
  },
  {
    id: 'family-attic',
    slug: 'family-attic',
    tier: 'SIGNATURE LOFT',
    category: 'signature',
    title: 'Family Attic',
    tagline: 'Top-floor honey-pine A-frame loft crafted for unhurried family mountain stays',
    description:
      'Our spacious pitched-timber attic sanctuary with generous family sleeping space, crimson velvet drapes, and sweeping windows framing Manali pine ridges.',
    longDescription:
      'Tucked beneath a hand-planed honey-pine gable at the highest level of the chalet, the Family Attic wraps your group in acoustic warmth and authentic Himachali woodwork, with panoramic picture windows opening directly onto forested Himalayan slopes.',
    pricePerNight: 7500,
    price: 'From ₹7,500 / night',
    size: '55 m²',
    bed: 'Family Loft',
    view: 'Pine Ridge View',
    maxAdults: 4,
    maxChildren: 2,
    inventoryCount: 4,
    image: '/images/DSC_2387.jpg',
    gallery: ['/images/DSC_2387.jpg', '/images/DSC_2409.jpg', '/images/DSC_2446.jpg'],
    specs: [
      { label: '55 m²', icon: 'size' },
      { label: 'Family Loft', icon: 'bed' },
      { label: 'Pine Ridge View', icon: 'view' },
      { label: 'Sleeps Up to 6', icon: 'feature' },
    ],
    inRoomFeatures: [
      'Expansive pitched pinewood attic loft layout for families',
      'Gabled mountain-view picture window with velvet drapes',
      'Generous sleeping setup with layered artisanal throws',
      'Smart temperature control & warm reading lamps',
      '24-hour in-room dining & concierge intercom',
      'Stone-finished en-suite bathroom with hot rain shower',
    ],
    cancellationPolicy: 'Free cancellation up to 7 days prior to check-in',
    reverse: false,
  },
];

export const BOOKING_ADDONS: BookingAddon[] = [
  {
    id: 'bonfire-kahwa',
    title: 'Private Himalayan Bonfire & Kahwa',
    description: 'Evening cedarwood bonfire in the garden lounge with spiced saffron Kahwa & roasted snacks.',
    price: 2500,
    pricingMode: 'per-stay',
    badge: 'POPULAR',
  },
  {
    id: 'suv-transfer',
    title: 'Bhuntar Airport / Volvo SUV Transfer',
    description: 'Chauffeur-driven private SUV pickup or drop-off with luggage assistance.',
    price: 3000,
    pricingMode: 'per-stay',
    badge: 'CONVENIENCE',
  },
  {
    id: 'celebration-setup',
    title: 'Celebration & Candlelight Suite Styling',
    description: 'Artisanal floral arrangement, warm candlelight ambiance, and house celebration cake.',
    price: 4500,
    pricingMode: 'per-stay',
    badge: 'OCCASIONS',
  },
  {
    id: 'himachali-dham',
    title: 'Traditional Himachali Dham Tasting',
    description: 'Chef-curated multi-course heritage feast served on your private balcony or dining lounge.',
    price: 1800,
    pricingMode: 'per-guest',
    badge: 'CULINARY',
  },
];

export const NEARBY_LANDMARKS = [
  { name: 'Manali Mall Road', distance: '8.5 km', driveTime: '20 mins' },
  { name: 'Hadimba Devi Temple', distance: '10.2 km', driveTime: '25 mins' },
  { name: 'Naggar Heritage Castle', distance: '14.5 km', driveTime: '30 mins' },
  { name: 'Solang Valley', distance: '21.0 km', driveTime: '45 mins' },
  { name: 'Atal Tunnel (South Portal)', distance: '33.0 km', driveTime: '60 mins' },
  { name: 'Kullu–Manali Airport (KUU)', distance: '46.0 km', driveTime: '75 mins' },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    src: '/images/DSC_2564.jpg',
    alt: 'Three-story hand-carved cedar balconies of the Panaah estate in Manali',
    caption: 'Panaah Estate — Traditional Himachali timber architecture & orchard grounds',
    category: 'Architecture',
    locationTag: 'Estate Grounds',
    span: 'hero',
  },
  {
    id: 'gal-2',
    src: '/images/DSC_2484.jpg',
    alt: 'Coffered timber ceiling and king bed inside the Studio Suites',
    caption: 'Studio Suites — Coffered cedar ceiling & corner valley lounge',
    category: 'Interiors',
    locationTag: 'Upper Chalet Wing',
  },
  {
    id: 'gal-3',
    src: '/images/suite-balcony.jpg',
    alt: 'Orchard trees framing timber balconies and snow-dusted Himalayan peaks',
    caption: 'Morning Horizon — Snow peaks rising behind our cedar verandas',
    category: 'Himalayan Vistas',
    locationTag: 'East Deck & Orchard',
  },
  {
    id: 'gal-4',
    src: '/images/DSC_2387.jpg',
    alt: 'A-frame pine-paneled Family Attic bedroom with crimson curtains framing pines',
    caption: 'Family Attic — Pitched pine paneling & mountain forest views',
    category: 'Interiors',
    locationTag: 'Attic Suite Wing',
  },
  {
    id: 'gal-5',
    src: '/images/DSC_2409.jpg',
    alt: 'Two steaming teacups beside a ceramic vase overlooking a carved balcony',
    caption: 'Morning Rituals — Steaming Kashmiri Kahwa in the sunlit corner alcove',
    category: 'Dining & Rituals',
    locationTag: 'Veranda Alcove',
  },
  {
    id: 'gal-6',
    src: '/images/DSC_2498.jpg',
    alt: 'Sunlit dining pavilion with timber tables and classic Himalayan wood stove',
    caption: 'The Mountain Hearth — Vaulted dining hall with cast-iron stove',
    category: 'Dining & Rituals',
    locationTag: 'Hearth Dining Pavilion',
  },
  {
    id: 'gal-7',
    src: '/images/DSC_2350.jpg',
    alt: 'Pair of carved wooden armchairs overlooking sunny balcony and pine ridges',
    caption: 'Sunlit Sit-Out — Hardwood lounge seating facing the deodar hills',
    category: 'Interiors',
    locationTag: 'Garden & Balcony Wing',
  },
  {
    id: 'gal-8',
    src: '/images/DSC_2446.jpg',
    alt: 'Marble-walled ensuite bath with vessel basin on warm pine cabinetry',
    caption: 'Warm Stone Bath — Travertine walls, glass shower & timber vanity',
    category: 'Interiors',
    locationTag: 'Signature Suite Bath',
  },
  {
    id: 'gal-9',
    src: '/images/DSC_2466.jpg',
    alt: 'Potted succulent on a pine windowsill overlooking snow-patched valley pines',
    caption: 'Elevation 2,050m — Quiet alpine window details & snowy ridgelines',
    category: 'Himalayan Vistas',
    locationTag: 'North Picture Window',
  },
];
