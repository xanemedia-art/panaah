export interface AmenityItem {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  icon: 'pool' | 'mountain' | 'utensils' | 'trees' | 'shield' | 'wind' | 'concierge';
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

export interface NearbyLandmark {
  name: string;
  distance: string;
  driveTime: string;
}

export const PROPERTY_CONFIG = {
  brand: 'KRIDAY VILLA',
  displayName: 'Kriday Villa',
  domain: 'https://www.kridayteaan.com',
  subtitle: 'A Boutique Himalayan Resort & Pool Sanctuary',
  locationShort: 'JAGATSUKH, MANALI',
  coordinatesDisplay: '32.1976° N, 77.2143° E',
  lat: 32.1975891,
  lng: 77.2143484,
  elevationDisplay: 'ELEV. 2,050M',
  addressLines: ['Duhangan Road, Jagatsukh', 'Manali, Himachal Pradesh 175143, India'],
  phone: '+91 7650007000',
  whatsappDigits: '917650007000',
  email: 'reservations@kridayteaan.com',
  checkInTime: '2:00 PM onwards',
  checkOutTime: '11:00 AM',
  mapsPinUrl:
    'https://www.google.com/maps/place/Kriday+Villa/@32.1975891,77.2143484,1007m/data=!3m1!1e3!4m13!1m2!2m1!1skriday+villa!3m9!1s0x390463c6d29d9e79:0xb10d8cf4d480f8a9!5m2!4m1!1i2!8m2!3d32.1975891!4d77.2143484!15sCgxrcmlkYXkgdmlsbGFaDiIMa3JpZGF5IHZpbGxhkgEFdmlsbGHgAQA!16s%2Fg%2F11jlsl_jyt?entry=ttu',
  mapsEmbedQuery: '32.1975891,77.2143484',
  fullBuyoutPerNight: 58000,
  complianceNote:
    'Himachal Tourism Registered Boutique Resort · Certified Hospitality & Culinary Hygiene Compliance',
  poolPhotoSlot: '/images/DSC_2564.jpg',
};

export const HERO_SLIDES = [
  {
    src: '/images/DSC_2564.jpg',
    alt: 'Three-story hand-carved timber chalet and orchard pavilion at Kriday Villa in Jagatsukh, Manali under crisp alpine skies',
    code: '01 / 2,050M JAGATSUKH ESTATE',
  },
  {
    src: '/images/DSC_2484.jpg',
    alt: 'Coffered timber Studio Suite bedroom with corner balcony windows at Kriday Villa, Jagatsukh',
    code: '02 / CEDAR SUITE SANCTUARY',
  },
  {
    src: '/images/DSC_2409.jpg',
    alt: 'Steaming morning Kashmiri Kahwa served beside a sunlit timber balcony at Kriday Villa in Jagatsukh, Manali',
    code: '03 / MORNING KAHWA RITUAL',
  },
];

export const STORY_STATS = [
  { value: '2024', label: 'ESTABLISHED' },
  { value: '12', label: 'RESORT KEYS' },
  { value: '1', label: 'OUTDOOR POOL' },
  { value: '360°', label: 'MOUNTAIN VIEW' },
];

export const STORY_BEATS: StoryBeat[] = [
  {
    id: 'jagatsukh-estate',
    chapter: 'CHAPTER 01',
    title: 'From Private Mountain Estate to Boutique Sanctuary',
    body: 'Tucked along Duhangan Road in historic Jagatsukh—Manali’s serene Left Bank village at 2,050 meters—Kriday Villa evolved from a private family mountain estate into a Himachal Tourism registered boutique resort. Away from Mall Road traffic, apple orchards and towering deodar slopes set a calm rhythm from dawn till dusk.',
    image: '/images/DSC_2387.jpg',
    focalCaption: 'Hand-planed honey pine A-frame loft framing deodar slopes in Jagatsukh',
  },
  {
    id: 'craft-and-pool',
    chapter: 'CHAPTER 02',
    title: 'Handcrafted Cedar Suites & Outdoor Pool Sanctuary',
    body: 'Three stories of carved timber balconies, natural stone masonry, and twelve thoughtfully appointed suites anchor the estate around terraced lawns and a seasonal outdoor freshwater swimming pool. Guests swim surrounded by orchard greenery before retreating inside for acoustic warmth and bespoke mountain hospitality.',
    image: '/images/DSC_2564.jpg',
    focalCaption: 'Three-tier carved timber facade and orchard pavilion on the Jagatsukh Left Bank grounds',
  },
  {
    id: 'left-bank-rituals',
    chapter: 'CHAPTER 03',
    title: 'Left Bank Stillness & Unhurried Rituals',
    body: 'Mornings begin with saffron-infused Kashmiri Kahwa beside sunlit balcony alcoves; afternoons linger by orchard loungers, poolside shade, or quiet reading corners before evenings gather around our wood-fired hearth stove and cedarwood bonfires beneath crisp Himalayan stars.',
    image: '/images/DSC_2409.jpg',
    focalCaption: 'Steaming morning Kahwa served in the sunlit veranda alcove overlooking pines',
  },
];

export const AMENITIES: AmenityItem[] = [
  {
    id: 'outdoor-pool',
    number: '01',
    title: 'Outdoor Swimming Pool',
    tagline: 'Seasonal Orchard-Side Freshwater Pool & Cedar Loungers',
    description:
      'Take a refreshing dip in Kriday Villa’s seasonal outdoor freshwater swimming pool, framed by cedar loungers, clean alpine sunlight, and lush Jagatsukh orchard greens.',
    image: '/images/DSC_2564.jpg',
    icon: 'pool',
    highlights: [
      'Seasonal outdoor freshwater pool surrounded by apple trees & valley views',
      'Handcrafted cedar sun loungers & complimentary plush poolside towels',
      'Quiet 12-key resort access without crowded day-pass traffic',
    ],
    timings: 'Seasonal Daytime Access · 8:00 AM – 6:30 PM (Weather Permitting)',
  },
  {
    id: 'mountain-views',
    number: '02',
    title: 'Mountain Views',
    tagline: 'Unbroken 360° Himalayan Horizons',
    description:
      'Wake to sweeping vistas of snow-lined Pir Panjal ridgelines, deodar pine slopes, and sunlit orchard terraces from Kriday Villa’s private balconies and upper decks.',
    image: '/images/suite-balcony.jpg',
    icon: 'mountain',
    highlights: [
      'East-facing sunrise decks & alpenglow balcony sit-outs',
      'Stargazing binoculars & warm Kullu woollen throws on request',
      'Unobstructed forested slope sightlines from upper timber wings',
    ],
    timings: 'All Day · Peak Alpenglow 5:45 PM – 6:30 PM',
  },
  {
    id: 'gourmet-dining',
    number: '03',
    title: 'Gourmet Dining',
    tagline: 'Mountain Hearth & Artisanal Flavors',
    description:
      'Savor authentic Himachali comfort classics alongside continental favorites in our sunlit cast-iron-stove dining pavilion, cooked fresh with seasonal Kullu valley produce.',
    image: '/images/DSC_2498.jpg',
    icon: 'utensils',
    highlights: [
      'Traditional Himachali Siddu, Chana Madra & curated Dham tasting menus',
      'Dedicated Pure Vegetarian, Jain & allergy-conscious preparations',
      'In-suite breakfast trays & bespoke candlelit garden table setups',
    ],
    timings: 'Breakfast 7:30 AM – 10:30 AM · Dinner 7:00 PM – 10:30 PM',
  },
  {
    id: 'orchard-garden-retreat',
    number: '04',
    title: 'Orchard & Garden Retreat',
    tagline: 'Manicured Alpine Flora & Stone Walks',
    description:
      'Stroll unhurriedly across terraced apple-orchard lawns, stone pathways, and quiet garden seating pockets designed for reading, breathwork, and evening bonfires.',
    image: '/images/DSC_2564.jpg',
    icon: 'trees',
    highlights: [
      'Stone-laid garden paths edged by fruiting apple trees & mountain herbs',
      'Evening cedarwood bonfire pit with spiced Kashmiri Kahwa service',
      'Morning yoga & meditation mats arranged on the sunlit lawn',
    ],
    timings: 'Open 6:00 AM – 10:30 PM · Bonfire 7:00 PM onwards',
  },
  {
    id: 'private-parking',
    number: '05',
    title: 'Private Gated Parking',
    tagline: 'Secure Estate Access & Chauffeur Transfers',
    description:
      'Arrive effortlessly right up to our gated Duhangan Road compound with complimentary private SUV parking, zero uphill luggage drags, and optional airport transfers.',
    image: '/images/DSC_2350.jpg',
    icon: 'shield',
    highlights: [
      '24/7 guarded gated estate compound with comfortable SUV turning radius',
      'Bell-desk luggage assistance directly from vehicle to suite',
      'On-request chauffeur SUV transfers from Bhuntar Airport (KUU) & Manali Volvo stand',
    ],
    timings: '24/7 Gated Parking & Security Coverage',
  },
  {
    id: 'fresh-alpine-air',
    number: '06',
    title: 'Fresh Alpine Air',
    tagline: '2,050m Jagatsukh Left Bank Microclimate',
    description:
      'Breathe crisp cedar-scented mountain air in Jagatsukh, far removed from highway exhaust and dense Mall Road crowds while staying effortlessly connected to valley sights.',
    image: '/images/DSC_2409.jpg',
    icon: 'wind',
    highlights: [
      'Bordered by protected deodar pine slopes along quiet Duhangan Road',
      'Cross-ventilated heritage windows paired with winter climate heating',
      'Morning village heritage walks toward ancient Jagatsukh temples',
    ],
    timings: 'Guided Morning Village & Forest Walks · 7:00 AM on Request',
  },
  {
    id: 'concierge',
    number: '07',
    title: '24/7 Boutique Concierge',
    tagline: 'Bespoke Himalayan Itineraries',
    description:
      'Our on-site Kriday Villa hosts coordinate every detail personally—from Atal Tunnel snow excursions and Naggar heritage drives to honeymoon room styling.',
    image: '/images/DSC_2484.jpg',
    icon: 'concierge',
    highlights: [
      'Curated day trips to Atal Tunnel, Sissu, Solang Valley & Naggar Castle',
      'Celebration & honeymoon floral suite styling with house cake',
      'Direct 24/7 WhatsApp & in-villa host assistance on +91 7650007000',
    ],
    timings: '24 Hours · Dedicated Villa Host',
  },
];

export const MEAL_PLANS: MealPlanOption[] = [
  {
    id: 'ep',
    code: 'EP',
    name: 'Room Only',
    description: 'Includes welcome Himalayan Kahwa, gated parking & resort estate access.',
    perNightDelta: 0,
  },
  {
    id: 'cp',
    code: 'CP',
    name: 'Bed & Breakfast',
    description: 'Artisanal Himachali & continental breakfast for registered suite guests.',
    perNightDelta: 1500,
  },
  {
    id: 'map',
    code: 'MAP',
    name: 'Half-Board (Breakfast + Dinner)',
    description: 'Daily breakfast plus 3-course curated mountain dinner in our hearth dining hall.',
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
      'Our signature studio suite at Kriday Villa offering panoramic views of the Jagatsukh valley peaks, featuring a private timber balcony, plush king bed, and warm cedar-inspired interiors.',
    longDescription:
      'Positioned on the upper timber levels of Kriday Villa for sweeping sightlines across Jagatsukh’s deodar slopes, our 45 m² Studio Suites pair coffered cedar joinery with organic cotton bedding, a sunlit two-chair reading and remote-work alcove, climate-controlled winter heating, and glass doors opening onto your private furnished balcony.',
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
      'Private furnished timber balcony with Jagatsukh valley views',
      'Climate-controlled room heating & handwoven Kullu wool throws',
      'Coffered pine ceiling, plush king bed & organic cotton linens',
      'Sunlit corner seating alcove, work-friendly table & tea/coffee setup',
      'High-speed Wi-Fi & 55" smart entertainment display',
      'Marble-walled rain shower with hot water & botanical bath essentials',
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
    tagline: 'Serene timber-lined sanctuary opening toward orchard greens & pool lawns',
    description:
      'A peaceful suite at Kriday Villa overlooking our landscaped orchard trees and outdoor pool grounds, crafted for quiet comfort surrounded by Jagatsukh nature.',
    longDescription:
      'Step into warm hardwood interiors framed by crimson drapes, pitched pine rafters, and wide picture windows overlooking Kriday Villa’s sunlit veranda and orchard greens. Designed for unhurried mornings, poolside strolls, and restful sleep, the 38 m² Garden Suite immerses guests in birdsong and fresh alpine air.',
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
      'Sunlit corner veranda seating facing orchard flora & pool lawn',
      'Plush queen bed with down & hypoallergenic pillows',
      'Climate-controlled winter heating & pitched cedar ceiling',
      'Curated morning Kashmiri Kahwa & breakfast tray option',
      'Complimentary high-speed Wi-Fi & in-room safe deposit',
      'Walk-in stone shower with hot water & herbal bath essentials',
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
      'Our spacious 55 m² pitched-timber attic sanctuary at Kriday Villa with generous family sleeping capacity, crimson velvet drapes, and sweeping windows framing Manali pine ridges.',
    longDescription:
      'Tucked beneath a hand-planed honey-pine gable on the top level of Kriday Villa, the Family Attic comfortably hosts up to 4 adults and 2 children in warm acoustic tranquility. Expansive gabled windows frame forested Himalayan ridges while climate-controlled heating and attentive villa service keep every generation cozy.',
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
      'Expansive pitched pinewood attic loft accommodating up to 6 guests',
      'Gabled mountain-view picture window with crimson velvet drapes',
      'Generous sleeping layout with layered artisanal winter throws',
      'Climate-controlled heating & warm bedside reading lamps',
      '24-hour in-room dining & direct Kriday Villa concierge intercom',
      'Travertine-finished en-suite bathroom with hot rain shower',
    ],
    cancellationPolicy: 'Free cancellation up to 7 days prior to check-in',
    reverse: false,
  },
];

export const BOOKING_ADDONS: BookingAddon[] = [
  {
    id: 'bonfire-kahwa',
    title: 'Private Himalayan Bonfire & Kahwa',
    description:
      'Evening cedarwood bonfire in Kriday Villa’s garden lounge with spiced saffron Kahwa & roasted snacks.',
    price: 2500,
    pricingMode: 'per-stay',
    badge: 'POPULAR',
  },
  {
    id: 'suv-transfer',
    title: 'Bhuntar Airport / Volvo SUV Transfer',
    description:
      'Chauffeur-driven private SUV pickup or drop-off directly to our Jagatsukh gated compound with luggage help.',
    price: 3000,
    pricingMode: 'per-stay',
    badge: 'CONVENIENCE',
  },
  {
    id: 'celebration-setup',
    title: 'Celebration & Candlelight Suite Styling',
    description:
      'Artisanal floral arrangement, warm candlelight ambiance, and house celebration cake for couples or milestones.',
    price: 4500,
    pricingMode: 'per-stay',
    badge: 'OCCASIONS',
  },
  {
    id: 'himachali-dham',
    title: 'Traditional Himachali Dham Tasting',
    description:
      'Chef-curated multi-course heritage feast served in our hearth dining hall or private balcony.',
    price: 1800,
    pricingMode: 'per-guest',
    badge: 'CULINARY',
  },
];

export const NEARBY_LANDMARKS: NearbyLandmark[] = [
  { name: 'Jagatsukh Temple Walk', distance: '1.0 km', driveTime: '5 mins' },
  { name: 'Manali Mall Road', distance: '6.5 km', driveTime: '20 mins' },
  { name: 'Hadimba Devi Temple', distance: '9.5 km', driveTime: '25 mins' },
  { name: 'Vashisht Hot Springs', distance: '10.5 km', driveTime: '30 mins' },
  { name: 'Naggar Heritage Castle', distance: '13.5 km', driveTime: '30 mins' },
  { name: 'Solang Valley', distance: '21.0 km', driveTime: '55 mins' },
  { name: 'Atal Tunnel (South Portal)', distance: '36.0 km', driveTime: '90 mins' },
  { name: 'Kullu–Manali Airport (Bhuntar KUU)', distance: '45.0 km', driveTime: '90 mins' },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    src: '/images/DSC_2564.jpg',
    alt: 'Three-story hand-carved cedar balconies and orchard pavilion at Kriday Villa in Jagatsukh, Manali',
    caption: 'Kriday Villa Estate — Three-tier carved timber facade & orchard grounds in Jagatsukh',
    category: 'Architecture',
    locationTag: 'Jagatsukh Estate Grounds',
    span: 'hero',
  },
  {
    id: 'gal-2',
    src: '/images/DSC_2484.jpg',
    alt: 'Coffered timber ceiling, king bed, and corner balcony window inside Kriday Villa Studio Suites',
    caption: 'Studio Suites — Coffered pine ceiling & sunlit corner valley lounge',
    category: 'Interiors',
    locationTag: 'Upper Chalet Wing',
  },
  {
    id: 'gal-3',
    src: '/images/suite-balcony.jpg',
    alt: 'Orchard boughs framing Kriday Villa timber balconies and snow-capped Himalayan peaks in Jagatsukh',
    caption: 'Morning Horizon — Snow peaks rising behind Kriday Villa’s cedar verandas',
    category: 'Himalayan Vistas',
    locationTag: 'East Deck & Orchard',
  },
  {
    id: 'gal-4',
    src: '/images/DSC_2387.jpg',
    alt: 'A-frame pine-paneled Family Attic bedroom at Kriday Villa with crimson curtains framing Jagatsukh pines',
    caption: 'Family Attic — Pitched honey-pine paneling & deodar forest views',
    category: 'Interiors',
    locationTag: 'Attic Loft Wing',
  },
  {
    id: 'gal-5',
    src: '/images/DSC_2409.jpg',
    alt: 'Two steaming teacups beside a ceramic vase overlooking Kriday Villa’s carved wooden balcony',
    caption: 'Morning Rituals — Steaming Kashmiri Kahwa in the sunlit veranda alcove',
    category: 'Dining & Rituals',
    locationTag: 'Veranda Tea Alcove',
  },
  {
    id: 'gal-6',
    src: '/images/DSC_2498.jpg',
    alt: 'Sunlit dining pavilion at Kriday Villa with handcrafted timber tables and cast-iron mountain wood stove',
    caption: 'The Mountain Hearth — Vaulted dining hall with classic cast-iron stove',
    category: 'Dining & Rituals',
    locationTag: 'Hearth Dining Pavilion',
  },
  {
    id: 'gal-7',
    src: '/images/DSC_2350.jpg',
    alt: 'Pair of carved wooden armchairs inside Kriday Villa looking onto sunny cedar balcony and pine ridges',
    caption: 'Sunlit Sit-Out — Hardwood lounge chairs facing the Jagatsukh hills',
    category: 'Interiors',
    locationTag: 'Garden & Balcony Wing',
  },
  {
    id: 'gal-8',
    src: '/images/DSC_2446.jpg',
    alt: 'Travertine-walled en-suite bath at Kriday Villa with vessel basin on warm pine cabinetry and glass shower',
    caption: 'Warm Stone Bath — Travertine walls, glass rain shower & timber vanity',
    category: 'Interiors',
    locationTag: 'Suite En-Suite Bath',
  },
  {
    id: 'gal-9',
    src: '/images/DSC_2466.jpg',
    alt: 'Potted succulent on a pine windowsill at Kriday Villa overlooking snow-patched Jagatsukh valley pines',
    caption: 'Elevation 2,050m — Quiet alpine window details & snowy Jagatsukh ridgelines',
    category: 'Himalayan Vistas',
    locationTag: 'North Picture Window',
  },
];
