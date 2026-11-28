import { MEAL_PLANS, PROPERTY_CONFIG, ROOMS } from './retreatData';

export interface StayIntentRow {
  id: string;
  searchIntent: string;
  kridayOfferingTitle: string;
  recommendedRoomSlug: 'studio-suites' | 'garden-suite' | 'family-attic' | 'villa-buyout';
  recommendedRoomTitle: string;
  startingTariff: number;
  tariffLabel: string;
  gstSlab: '12%' | '18%';
  standoutHighlights: string[];
  bookingHref: string;
}

export interface TariffBenchmarkRow {
  id: string;
  benchmarkTier: string;
  typicalLocation: string;
  typicalTariffBand: string;
  kridayValueComparison: string;
  transparencyNote: string;
}

export interface StayComparisonMatrix {
  eyebrow: string;
  heading: string;
  complianceDisclaimer: string;
  intentRows: StayIntentRow[];
  benchmarkRows: TariffBenchmarkRow[];
}

export interface TravelerIntentCard {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  idealFor: string;
  recommendedRoomTitle: string;
  startingTariffLabel: string;
  highlights: string[];
  ctaLabel: string;
  bookingHref: string;
}

export interface SeasonalCalendarEntry {
  id: 'snowfall' | 'apple-blossoms' | 'crisp-summer' | 'misty-orchards' | 'autumn-gold';
  months: string;
  seasonName: string;
  headline: string;
  dayTempCelsius: string;
  nightTempCelsius: string;
  atmosphere: string;
  roadAndAtalTunnelNotes: string;
  poolOperationNote: string;
  packingList: string[];
  bestSuiteSlug: 'studio-suites' | 'garden-suite' | 'family-attic';
  bestSuiteTitle: string;
  suitePickReason: string;
}

export interface AreaComparisonItem {
  id: 'jagatsukh-left-bank' | 'mall-road' | 'old-manali' | 'solang-approach';
  areaName: string;
  isKridayLocation: boolean;
  distanceFromMallRoad: string;
  trafficAndNoiseProfile: string;
  parkingAndAccess: string;
  surroundings: string;
  bestSuitedFor: string;
  considerations: string;
}

export interface PromoCodeSpec {
  code: 'KRIDAY10' | 'STAY3';
  discountRate: number;
  discountLabel: string;
  minNights: number;
  title: string;
  eligibilityNote: string;
}

export interface MealPlanMathRow {
  id: 'ep' | 'cp' | 'map';
  code: string;
  name: string;
  perRoomPerNightDelta: number;
  incrementalDinnerDelta: number;
  summary: string;
}

export interface DirectBookingBenefitItem {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
}

export interface DirectBookingBenefits {
  eyebrow: string;
  heading: string;
  promoCodes: PromoCodeSpec[];
  gstRuleSummary: {
    standardRoomRateThreshold: number;
    standardSlabPercent: number;
    aboveThresholdSlabPercent: number;
    explanation: string;
  };
  mealPlanMath: MealPlanMathRow[];
  cancellationPolicy: string;
  paymentFlexibility: string;
  whatsappConcierge: {
    phoneDisplay: string;
    whatsappDigits: string;
    whatsappUrl: string;
    email: string;
    availability: string;
  };
  benefits: DirectBookingBenefitItem[];
}

export interface KridayFaqItem {
  id: string;
  category:
    | 'Resort & Pool'
    | 'Suites & Tariffs'
    | 'Location & Access'
    | 'Dining & Seasons'
    | 'Direct Booking';
  question: string;
  answer: string;
}

const gardenSuite = ROOMS.find((room) => room.slug === 'garden-suite') ?? ROOMS[1];
const studioSuite = ROOMS.find((room) => room.slug === 'studio-suites') ?? ROOMS[0];
const familyAttic = ROOMS.find((room) => room.slug === 'family-attic') ?? ROOMS[2];

export const STAY_COMPARISON_MATRIX: StayComparisonMatrix = {
  eyebrow: 'TRANSPARENT STAY COMPARISON',
  heading: 'How Kriday Villa Compares Across Manali Stay Styles',
  complianceDisclaimer:
    'Kriday Villa is a Himachal Tourism registered boutique resort (not claiming a formal Ministry of Tourism star-category plaque). All tariff comparisons reflect Kriday Villa’s verified direct rates of ₹3,000–₹7,500 per night alongside typical Manali market expectations.',
  intentRows: [
    {
      id: 'boutique-resort-with-pool',
      searchIntent: 'Boutique Resort with Pool',
      kridayOfferingTitle: 'Orchard-Side Seasonal Freshwater Pool & 12-Key Calm',
      recommendedRoomSlug: 'garden-suite',
      recommendedRoomTitle: gardenSuite.title,
      startingTariff: gardenSuite.pricePerNight,
      tariffLabel: 'From ₹3,000 / night',
      gstSlab: '12%',
      standoutHighlights: [
        'Seasonal outdoor freshwater swimming pool with cedar sun loungers',
        'Low-density 12-key resort scale with zero day-pass crowds',
        'Sunlit apple-orchard lawns & hearth dining pavilion steps away',
      ],
      bookingHref: '/book?room=garden-suite&adults=2',
    },
    {
      id: 'suite-hotel',
      searchIntent: 'Suite Hotel',
      kridayOfferingTitle: 'Handcrafted Timber Suites with Balcony & Alcove Desk',
      recommendedRoomSlug: 'studio-suites',
      recommendedRoomTitle: studioSuite.title,
      startingTariff: studioSuite.pricePerNight,
      tariffLabel: 'From ₹4,500 / night',
      gstSlab: '12%',
      standoutHighlights: [
        'Generous 45 m² layout with coffered cedar ceiling & king bed',
        'Private furnished valley balcony plus indoor armchair table alcove',
        'High-speed Wi-Fi, 55" smart display & climate-controlled winter heating',
      ],
      bookingHref: '/book?room=studio-suites&adults=2',
    },
    {
      id: 'secluded-mountain-getaway',
      searchIntent: 'Secluded Mountain Getaway',
      kridayOfferingTitle: 'Jagatsukh Left Bank Sanctuary at 2,050m Elevation',
      recommendedRoomSlug: 'garden-suite',
      recommendedRoomTitle: gardenSuite.title,
      startingTariff: gardenSuite.pricePerNight,
      tariffLabel: 'From ₹3,000 / night',
      gstSlab: '12%',
      standoutHighlights: [
        '6.5 km south of Mall Road crowds along quiet Duhangan Road orchards',
        'Complimentary 24/7 gated SUV parking directly inside the estate',
        'Morning Kashmiri Kahwa rituals & evening cedarwood bonfires on request',
      ],
      bookingHref: '/book?room=garden-suite&adults=2',
    },
    {
      id: 'family-loft-sanctuary',
      searchIntent: 'Family Loft Sanctuary',
      kridayOfferingTitle: 'Top-Floor Honey-Pine A-Frame Loft for Multi-Gen Stays',
      recommendedRoomSlug: 'family-attic',
      recommendedRoomTitle: familyAttic.title,
      startingTariff: familyAttic.pricePerNight,
      tariffLabel: 'From ₹7,500 / night',
      gstSlab: '12%',
      standoutHighlights: [
        'Expansive 55 m² gabled attic loft sleeping up to 4 adults & 2 children',
        'Sweeping picture windows framing Jagatsukh deodar pine ridges',
        'Base ₹7,500 tariff stays within India’s 12% GST accommodation slab',
      ],
      bookingHref: '/book?room=family-attic&adults=4',
    },
  ],
  benchmarkRows: [
    {
      id: 'vs-3-star-mall-road',
      benchmarkTier: 'Typical 3-Star Mall Road Hotel',
      typicalLocation: 'Central Manali / Highway Bazaar Lanes',
      typicalTariffBand: '₹3,000 – ₹5,000 / night',
      kridayValueComparison:
        'At comparable ₹3,000–₹4,500 tariffs, Kriday Villa upgrades compact city rooms to 38–45 m² cedar suites with private balconies, orchard lawns, complimentary gated SUV parking, and seasonal outdoor pool access.',
      transparencyNote:
        '6.5 km (~20 min drive) from Mall Road shops in exchange for quiet alpine sleep and gated parking.',
    },
    {
      id: 'vs-4-star-cedar-resort',
      benchmarkTier: 'Typical 4-Star Manali Cedar Resort',
      typicalLocation: 'Naggar Road / Prini / Circuit House Belt',
      typicalTariffBand: '₹6,500 – ₹11,500 / night',
      kridayValueComparison:
        'Delivers genuine Kath-Kuni–inspired deodar carpentry, cast-iron-stove hearth dining, and an orchard-side outdoor pool across just 12 keys—while Garden Suites (₹3,000), Studio Suites (₹4,500), and Family Attics (₹7,500) stay inside the 12% base GST slab.',
      transparencyNote:
        'Boutique 12-key estate rather than a large multi-block convention property; spa/indoor heated plunge facilities are not offered.',
    },
    {
      id: 'vs-5-star-boutique-service',
      benchmarkTier: '5-Star Boutique Service Expectations',
      typicalLocation: 'High-End Valley Estates & Heritage Retreats',
      typicalTariffBand: '₹14,000 – ₹25,000+ / night',
      kridayValueComparison:
        'Provides high-touch villa host attentiveness—bespoke Himachali Dham tastings, pure vegetarian & Jain meal customization, floral celebration styling, Atal Tunnel trip logistics, and ₹58,000/night full 12-key buyouts—at accessible direct tariffs.',
      transparencyNote:
        'Kriday Villa does not claim an official 5-star classification; service centers on warm, certified Himachal Tourism registered hospitality.',
    },
  ],
};

export const TRAVELER_INTENTS: TravelerIntentCard[] = [
  {
    id: 'couples-honeymoon',
    badge: 'ROMANTIC SANCTUARY',
    title: 'Couples & Honeymoon Getaway',
    subtitle: 'Private cedar balconies, mountain sunrises & candlelight suite styling',
    idealFor: 'Couples & Anniversary Escapes',
    recommendedRoomTitle: 'Studio Suites (45 m²)',
    startingTariffLabel: 'From ₹4,500 / night',
    highlights: [
      'King bed under coffered cedar ceilings with furnished valley balcony',
      'Optional Celebration & Candlelight Suite Styling (₹4,500 per stay)',
      'Private garden bonfire with saffron Kashmiri Kahwa on request',
    ],
    ctaLabel: 'Book Couple Suite',
    bookingHref: '/book?room=studio-suites&adults=2',
  },
  {
    id: 'family-attic-retreat',
    badge: 'SPACIOUS LOFT',
    title: 'Family Attic Retreat',
    subtitle: 'Pitched honey-pine gable sleeping up to 6 in warm alpine comfort',
    idealFor: 'Families & Multi-Generation Groups',
    recommendedRoomTitle: 'Family Attic (55 m²)',
    startingTariffLabel: 'From ₹7,500 / night',
    highlights: [
      'Accommodates up to 4 adults & 2 children together in one timber loft',
      'Senior & kid-friendly comfort meals prepared fresh in our hearth kitchen',
      'Flat gated estate compound with easy car-to-room luggage access',
    ],
    ctaLabel: 'Book Family Attic',
    bookingHref: '/book?room=family-attic&adults=4',
  },
  {
    id: 'quiet-workation',
    badge: 'REMOTE WORK READY',
    title: 'Quiet Workation Stay',
    subtitle: 'High-speed Wi-Fi, sunlit armchair alcove desk & 10% off 3+ nights',
    idealFor: 'Remote Founders, Writers & Solo Creatives',
    recommendedRoomTitle: 'Studio Suites / Garden Suite',
    startingTariffLabel: 'From ₹3,000 / night · STAY3 10% Off',
    highlights: [
      'High-speed Wi-Fi with quiet orchard & deodar surroundings away from traffic',
      'Sunlit two-chair & coffee-table window alcove for focused morning calls',
      'French-press coffee, herbal teas & 10% STAY3 discount for 3+ night stays',
    ],
    ctaLabel: 'Plan Workation Stay',
    bookingHref: '/book?room=studio-suites&adults=1',
  },
  {
    id: 'pool-orchard-relaxation',
    badge: 'SLOW LIVING',
    title: 'Pool & Orchard Relaxation',
    subtitle: 'Seasonal outdoor freshwater pool, apple trees & unhurried veranda mornings',
    idealFor: 'Weekend Rest & Wellness Seekers',
    recommendedRoomTitle: 'Garden Suite (38 m²)',
    startingTariffLabel: 'From ₹3,000 / night',
    highlights: [
      'Direct garden-level charm opening onto orchard walkways & pool lawns',
      'Cedar sun loungers & crisp 2,050m Jagatsukh alpine air',
      'Morning yoga mats & guided Jagatsukh village temple walks nearby',
    ],
    ctaLabel: 'Reserve Garden Suite',
    bookingHref: '/book?room=garden-suite&adults=2',
  },
  {
    id: 'full-12-key-buyout',
    badge: 'EXCLUSIVE VILLA BUYOUT',
    title: 'Full 12-Key Resort Group Buyout',
    subtitle: 'Private command of all 12 suites, pool, lawns & dining pavilion',
    idealFor: 'Family Reunions, Intimate Celebrations & Team Offsites',
    recommendedRoomTitle: 'All 12 Keys (4 Studio + 4 Garden + 4 Family Attic)',
    startingTariffLabel: `₹${PROPERTY_CONFIG.fullBuyoutPerNight.toLocaleString('en-IN')} / night`,
    highlights: [
      'Exclusive privacy across all 12 rooms for up to 36+ family & group guests',
      'Dedicated hearth dining pavilion for curated Himachali Dham feasts',
      'Gated SUV parking & bespoke group day trips to Atal Tunnel & Naggar',
    ],
    ctaLabel: 'Enquire Full Buyout',
    bookingHref: '/book?room=villa-buyout&adults=12',
  },
];

export const SEASONAL_CALENDAR: SeasonalCalendarEntry[] = [
  {
    id: 'snowfall',
    months: 'Dec – Feb',
    seasonName: 'Snowfall',
    headline: 'Snow-Crowned Pines, Heated Timber Suites & Hearth Stove Warmth',
    dayTempCelsius: '4°C to 10°C',
    nightTempCelsius: '-4°C to 2°C',
    atmosphere:
      'Crisp mountain air with periodic winter snowfall blanketing Jagatsukh’s apple orchards, deodar ridges, and carved timber eaves.',
    roadAndAtalTunnelNotes:
      'Left Bank approach via Kullu stays well-cleared on most days; 4×4 taxis or snow chains are advised after fresh storms when driving north to Solang (21 km) or Atal Tunnel (36 km).',
    poolOperationNote:
      'Seasonal outdoor freshwater pool is closed for winter freezing; guests enjoy climate-controlled room heating, hot showers, and the dining hall’s cast-iron wood stove.',
    packingList: [
      'Thermal base layers & insulated down jacket',
      'Waterproof snow boots with good grip',
      'Woollen beanie, gloves & lip balm',
      'UV sunglasses for bright snow glare',
    ],
    bestSuiteSlug: 'family-attic',
    bestSuiteTitle: 'Family Attic',
    suitePickReason:
      'Enclosed honey-pine pitched ceiling holds ambient heating wonderfully while gabled windows frame snowfall across the pines.',
  },
  {
    id: 'apple-blossoms',
    months: 'Mar – Apr',
    seasonName: 'Apple Blossoms',
    headline: 'Orchard Blooms in Jagatsukh & Residual Snow at Atal Tunnel',
    dayTempCelsius: '12°C to 20°C',
    nightTempCelsius: '3°C to 9°C',
    atmosphere:
      'Delicate white-and-pink apple blossoms open across Kriday Villa’s Left Bank orchards beneath clear skies and snow-dusted high peaks.',
    roadAndAtalTunnelNotes:
      'Smooth dry driving on Duhangan Road and Naggar Left Bank; Atal Tunnel (36 km / 90 mins) gives effortless access to spring snow fields in Sissu and Lahaul.',
    poolOperationNote:
      'Pool grounds awaken for sunny midday lounging as daytime temperatures warm into late April (pool swims weather-permitting).',
    packingList: [
      'Light fleece & packable windproof shell',
      'Comfortable walking shoes for Jagatsukh temple trails',
      'Light evening sweater for chilly dusk bonfires',
      'Sunscreen & camera for orchard blossoms',
    ],
    bestSuiteSlug: 'garden-suite',
    bestSuiteTitle: 'Garden Suite',
    suitePickReason:
      'Picture windows and corner veranda seating place you directly beside blooming orchard trees and morning birdsong.',
  },
  {
    id: 'crisp-summer',
    months: 'May – Jun',
    seasonName: 'Crisp Summer',
    headline: 'Peak Outdoor Pool Season, Sunny Orchards & Pleasant 2,050m Breezes',
    dayTempCelsius: '18°C to 26°C',
    nightTempCelsius: '9°C to 14°C',
    atmosphere:
      'Bright sunny mountain days and cool cedar-scented nights offer ideal relief from North Indian plains summer heat.',
    roadAndAtalTunnelNotes:
      'Jagatsukh’s Left Bank route bypasses heavy peak-season Mall Road jams when traveling toward Naggar or Kullu; start early (before 8:00 AM) for Solang & Atal Tunnel.',
    poolOperationNote:
      'Prime operating season for Kriday Villa’s outdoor freshwater swimming pool (8:00 AM – 6:30 PM) with cedar sun loungers amidst green orchard foliage.',
    packingList: [
      'Swimwear & flip-flops for the outdoor freshwater pool',
      'Breathable cotton daywear & light jacket for evenings',
      'Broad-spectrum SPF, sun hat & polarized sunglasses',
      'Daypack for Solang & Sissu excursions',
    ],
    bestSuiteSlug: 'studio-suites',
    bestSuiteTitle: 'Studio Suites',
    suitePickReason:
      '45 m² private timber balconies let you savor long daylight hours overlooking lush valley slopes after afternoon swims.',
  },
  {
    id: 'misty-orchards',
    months: 'Jul – Sep',
    seasonName: 'Misty Orchards',
    headline: 'Drifting Valley Clouds, Ripening Apples & Quiet Monsoon Calm',
    dayTempCelsius: '17°C to 23°C',
    nightTempCelsius: '12°C to 16°C',
    atmosphere:
      'Emerald pine hills wrapped in low-drifting mist, fruiting orchard boughs, and deeply tranquil off-peak serenity.',
    roadAndAtalTunnelNotes:
      'Verify Himachal PWD / NH-3 advisories before monsoon highway drives and keep flexible travel buffers; Atal Tunnel excursions remain dependent on daily weather clearance.',
    poolOperationNote:
      'Pool access operates between clear sunny spells; covered cedar balconies, hot Kashmiri Kahwa, and quiet workation setups shine indoors.',
    packingList: [
      'Light waterproof rain jacket & umbrella',
      'Quick-dry footwear with non-slip soles',
      'Light sweatshirt for cool misty evenings',
      'Books or laptop for slow rainy-day alcove hours',
    ],
    bestSuiteSlug: 'garden-suite',
    bestSuiteTitle: 'Garden Suite',
    suitePickReason:
      'Cozy hardwood interiors, hot stone showers, and sheltered veranda views turn passing mountain mist into pure restoration.',
  },
  {
    id: 'autumn-gold',
    months: 'Oct – Nov',
    seasonName: 'Autumn Gold',
    headline: 'Crystal-Clear Pir Panjal Skies, Golden Foliage & Crisp Nights',
    dayTempCelsius: '11°C to 19°C',
    nightTempCelsius: '2°C to 8°C',
    atmosphere:
      'Post-monsoon atmospheric clarity unveils sharp snow-capped ridgelines, amber orchard leaves, and golden Himalayan twilight.',
    roadAndAtalTunnelNotes:
      'Ideal clear-road driving across Left Bank Road, Naggar Castle (30 mins), Solang Valley (55 mins), and Atal Tunnel (90 mins) with minimal peak traffic.',
    poolOperationNote:
      'Sunny October midday lounging transitions into crisp late-autumn bonfire evenings as pool water cools toward November winterization.',
    packingList: [
      'Layered sweater & warm evening fleece/jacket',
      'Sturdy sneakers for heritage walks & castle climbs',
      'Moisturizer for crisp dry mountain air',
      'Binoculars or tripod for crystal-clear night skies',
    ],
    bestSuiteSlug: 'studio-suites',
    bestSuiteTitle: 'Studio Suites',
    suitePickReason:
      'East-facing corner views and private balconies frame Manali’s clearest post-monsoon sunrises and evening alpenglow.',
  },
];

export const AREA_COMPARISON: AreaComparisonItem[] = [
  {
    id: 'jagatsukh-left-bank',
    areaName: 'Jagatsukh — Left Bank Road (Kriday Villa)',
    isKridayLocation: true,
    distanceFromMallRoad: '6.5 km south (~20 mins)',
    trafficAndNoiseProfile:
      'Calm village orchards & cedar slopes along Duhangan Road; virtually zero late-night traffic horns.',
    parkingAndAccess:
      'Direct flat vehicular drive-in with complimentary 24/7 gated SUV parking inside Kriday Villa.',
    surroundings:
      'Apple orchards, deodar hills, 8th-century Jagatsukh temples (1.0 km walk), and smooth Naggar Left Bank access.',
    bestSuitedFor:
      'Families, honeymoon couples, quiet remote workations, and guests wanting an outdoor pool & gated calm.',
    considerations:
      '20-minute drive to Mall Road shopping; private transport or concierge-arranged cabs recommended for evening town visits.',
  },
  {
    id: 'mall-road',
    areaName: 'Mall Road (Central Manali)',
    isKridayLocation: false,
    distanceFromMallRoad: '0 km (Town Center)',
    trafficAndNoiseProfile:
      'Dense commercial bustle, bus-stand activity, and peak-season bumper-to-bumper congestion.',
    parkingAndAccess:
      'Strict no-vehicle pedestrian zones; limited municipal parking lots often requiring separate walks with bags.',
    surroundings:
      'Multi-story market buildings, souvenir shops, bakeries, and highway transit hubs.',
    bestSuitedFor:
      'Overnight transit travelers prioritizing walk-out street shopping or proximity to bus stands.',
    considerations:
      'Minimal garden space, high ambient street noise, and rare outdoor pool availability.',
  },
  {
    id: 'old-manali',
    areaName: 'Old Manali',
    isKridayLocation: false,
    distanceFromMallRoad: '2.5 km north (~12–20 mins)',
    trafficAndNoiseProfile:
      'Lively cafe culture, acoustic music venues, and busy narrow lanes during tourist season.',
    parkingAndAccess:
      'Narrow steep alleys; many hilltop guesthouses lack on-site parking and require uphill footpath climbs.',
    surroundings:
      'Backpacker hostels, Manalsu river cafes, and heritage village lanes near Manu Temple.',
    bestSuitedFor:
      'Solo backpackers and young travelers looking for social nightlife and walk-around cafes.',
    considerations:
      'Challenging luggage access for seniors or families with children and late-evening ambient noise.',
  },
  {
    id: 'solang-approach',
    areaName: 'Solang / Palchan Road Approach',
    isKridayLocation: false,
    distanceFromMallRoad: '12 – 15 km north (21 km from Kriday Villa)',
    trafficAndNoiseProfile:
      'Quiet outside excursion hours, but prone to heavy daytime tourist convoys toward Atal Tunnel & ski slopes.',
    parkingAndAccess:
      'Highway-side parking pockets; winter snow spells frequently restrict two-wheel-drive vehicles beyond Solang.',
    surroundings:
      'High-altitude adventure meadows, paragliding landings, and steep Beas river gorges.',
    bestSuitedFor:
      'Single-purpose snow sports & early-morning Lahaul pass excursions.',
    considerations:
      'Colder wind exposure, fewer local village eateries off-season, and longer backtracking toward Kullu/Naggar.',
  },
];

const epPlan = MEAL_PLANS.find((m) => m.id === 'ep') ?? MEAL_PLANS[0];
const cpPlan = MEAL_PLANS.find((m) => m.id === 'cp') ?? MEAL_PLANS[1];
const mapPlan = MEAL_PLANS.find((m) => m.id === 'map') ?? MEAL_PLANS[2];

export const DIRECT_BOOKING_BENEFITS: DirectBookingBenefits = {
  eyebrow: 'BOOK DIRECT ADVANTAGE',
  heading: 'Direct Resort Privileges & Transparent Tariff Math',
  promoCodes: [
    {
      code: 'KRIDAY10',
      discountRate: 0.1,
      discountLabel: '10% OFF',
      minNights: 1,
      title: 'Direct Sanctuary Welcome',
      eligibilityNote:
        'Instant 10% savings on room + meal plan totals for any direct 1+ night reservation.',
    },
    {
      code: 'STAY3',
      discountRate: 0.1,
      discountLabel: '10% OFF (3+ NIGHTS)',
      minNights: 3,
      title: 'Extended Stay Privilege',
      eligibilityNote:
        '10% off room + meal plan totals for 3-night or longer Jagatsukh retreats & workations.',
    },
  ],
  gstRuleSummary: {
    standardRoomRateThreshold: 7500,
    standardSlabPercent: 12,
    aboveThresholdSlabPercent: 18,
    explanation:
      'All three Kriday Villa suite categories — Garden Suite (₹3,000), Studio Suites (₹4,500), and Family Attic (₹7,500) — sit at or below ₹7,500 per night, keeping base accommodation in India’s 12% GST slab. When an added meal plan pushes the effective nightly room+meal rate above ₹7,500 (or for ₹58,000 full resort buyouts and optional add-ons), 18% GST applies transparently at checkout.',
  },
  mealPlanMath: [
    {
      id: 'ep',
      code: epPlan.code,
      name: epPlan.name,
      perRoomPerNightDelta: epPlan.perNightDelta,
      incrementalDinnerDelta: 0,
      summary: 'Base room tariff (+₹0/night) — includes welcome Himalayan Kahwa, Wi-Fi & gated parking.',
    },
    {
      id: 'cp',
      code: cpPlan.code,
      name: cpPlan.name,
      perRoomPerNightDelta: cpPlan.perNightDelta,
      incrementalDinnerDelta: 0,
      summary: `Add +₹${cpPlan.perNightDelta.toLocaleString('en-IN')} per room/night for daily Himachali & continental breakfast.`,
    },
    {
      id: 'map',
      code: mapPlan.code,
      name: mapPlan.name,
      perRoomPerNightDelta: mapPlan.perNightDelta,
      incrementalDinnerDelta: mapPlan.perNightDelta - cpPlan.perNightDelta,
      summary: `Add +₹${mapPlan.perNightDelta.toLocaleString('en-IN')} per room/night (+₹${(
        mapPlan.perNightDelta - cpPlan.perNightDelta
      ).toLocaleString('en-IN')} above CP) for daily breakfast + 3-course mountain dinner.`,
    },
  ],
  cancellationPolicy: 'Free cancellation up to 7 days prior to check-in on all direct bookings.',
  paymentFlexibility:
    'Lock in your dates online with a 30% reservation advance or request Pay at Property via direct booking.',
  whatsappConcierge: {
    phoneDisplay: PROPERTY_CONFIG.phone,
    whatsappDigits: PROPERTY_CONFIG.whatsappDigits,
    whatsappUrl: `https://wa.me/${PROPERTY_CONFIG.whatsappDigits}?text=${encodeURIComponent(
      'Hello Kriday Villa, I would like to enquire about a direct stay in Jagatsukh, Manali.'
    )}`,
    email: PROPERTY_CONFIG.email,
    availability: '24/7 Direct Villa Host Support',
  },
  benefits: [
    {
      id: 'direct-promos',
      eyebrow: 'INSTANT SAVINGS',
      title: 'KRIDAY10 & STAY3 (10% Off)',
      description:
        'Apply KRIDAY10 on any direct stay or STAY3 on 3+ night bookings for a straight 10% reduction on suite and meal totals without OTA markups.',
    },
    {
      id: 'gst-advantage',
      eyebrow: '12% GST SLAB',
      title: 'Transparent ₹3,000–₹7,500 Tariffs',
      description:
        'Every suite category starts at or below ₹7,500/night, preserving the lower 12% accommodation GST slab on standard room bookings.',
    },
    {
      id: 'meal-clarity',
      eyebrow: 'EP / CP / MAP MATH',
      title: 'Zero-Guesswork Meal Upgrades',
      description:
        'Add Bed & Breakfast (CP) for ₹1,500/room/night or Half-Board Dinner (MAP) for ₹3,600/room/night—clearly itemized before payment.',
    },
    {
      id: 'free-cancellation',
      eyebrow: 'FLEXIBLE PLANS',
      title: '7-Day Free Cancellation',
      description:
        'Cancel penalty-free up to 7 days before arrival and choose between a 30% advance or Pay at Property options.',
    },
    {
      id: 'whatsapp-host',
      eyebrow: '24/7 CONCIERGE',
      title: 'Direct WhatsApp +91 7650007000',
      description:
        'Speak directly with our on-site Jagatsukh team for suite floor requests, Jain meals, Atal Tunnel cabs, or ₹58,000 full buyouts.',
    },
  ],
};

export const KRIDAY_FAQS: KridayFaqItem[] = [
  {
    id: 'faq-01',
    category: 'Resort & Pool',
    question: 'What makes Kriday Villa a boutique resort in Manali?',
    answer:
      'Kriday Villa is a Himachal Tourism registered 12-key boutique resort at 2,050 meters in Jagatsukh, Manali. Set amidst apple orchards and deodar hills, the resort pairs three-tier carved cedar architecture with three suite categories, a seasonal outdoor freshwater swimming pool, hearth dining, gated SUV parking, and 24/7 host concierge service.',
  },
  {
    id: 'faq-02',
    category: 'Location & Access',
    question: 'Where is Kriday Villa located, and is it a secluded stay away from Mall Road?',
    answer:
      'Kriday Villa sits on Duhangan Road in Jagatsukh along Manali’s quieter Left Bank (32.1976° N, 77.2143° E), roughly 6.5 km or 20 minutes from Mall Road. Surrounded by orchards and pine slopes rather than highway markets, guests enjoy peaceful sleep while remaining close to central sightseeing and temple walks.',
  },
  {
    id: 'faq-03',
    category: 'Resort & Pool',
    question: 'Does Kriday Villa have an outdoor swimming pool in Manali?',
    answer:
      'Yes. Kriday Villa features a seasonal outdoor freshwater swimming pool nestled beside our orchard greens and cedar sun loungers, open exclusively to our 12-key resort guests from 8:00 AM to 6:30 PM during warmer months. In freezing peak snowfall months, the pool closes for winter safety and maintenance.',
  },
  {
    id: 'faq-04',
    category: 'Suites & Tariffs',
    question: 'What suite types and nightly room tariffs does Kriday Villa offer?',
    answer:
      'Kriday Villa offers 12 timber-crafted suites across three categories: four 38 m² Garden Suites from ₹3,000 per night (queen bed, orchard veranda alcove), four 45 m² Studio Suites from ₹4,500 per night (king bed, private valley balcony), and four 55 m² Family Attics from ₹7,500 per night sleeping up to six.',
  },
  {
    id: 'faq-05',
    category: 'Suites & Tariffs',
    question: 'Which suite at Kriday Villa is best for couples and honeymooners?',
    answer:
      'Couples love our 45 m² Studio Suites (from ₹4,500 per night) for their private furnished timber balcony, king bed, coffered pine ceiling, and mountain lounge alcove. You can also add Celebration & Candlelight Suite Styling (₹4,500 per stay) with artisanal flowers, warm candlelight, and a house celebration cake.',
  },
  {
    id: 'faq-06',
    category: 'Suites & Tariffs',
    question: 'Does Kriday Villa have spacious family rooms or suites for children?',
    answer:
      'Yes. Our 55 m² Family Attic (from ₹7,500 per night) is a top-floor honey-pine A-frame loft designed for families, accommodating up to 4 adults and 2 children beneath gabled windows facing Jagatsukh pine ridges. Studio Suites (up to 3 adults, 1 child) and Garden Suites also welcome smaller families.',
  },
  {
    id: 'faq-07',
    category: 'Suites & Tariffs',
    question: 'Can families or corporate groups book a full buyout of Kriday Villa?',
    answer:
      'Yes. A full 12-key resort buyout at Kriday Villa is available at ₹58,000 per night, granting exclusive access to all four Studio Suites, four Garden Suites, and four Family Attics alongside the orchard lawns, seasonal outdoor pool, gated parking, and hearth dining pavilion for reunions or private retreats.',
  },
  {
    id: 'faq-08',
    category: 'Location & Access',
    question: 'How far is Kriday Villa from Mall Road, Hadimba Temple, Vashisht, and Solang Valley?',
    answer:
      'From Kriday Villa in Jagatsukh, the heritage Jagatsukh Temple Walk is just 1.0 km (5 minutes). Manali Mall Road is 6.5 km (20 minutes), Hadimba Devi Temple is 9.5 km (25 minutes), Vashisht Hot Springs is 10.5 km (30 minutes), and Solang Valley is 21.0 km (55 minutes) by road.',
  },
  {
    id: 'faq-09',
    category: 'Location & Access',
    question: 'How long is the drive to Naggar Castle and Atal Tunnel from Kriday Villa?',
    answer:
      'Naggar Heritage Castle lies 13.5 km (about 30 minutes) south of Kriday Villa along the scenic Left Bank road without Mall Road traffic. For high-altitude snow excursions toward Sissu and Lahaul, the Atal Tunnel South Portal is 36.0 km (roughly 90 minutes) north, with day trips arranged by our concierge.',
  },
  {
    id: 'faq-10',
    category: 'Location & Access',
    question: 'How far is Bhuntar Airport, and does Kriday Villa arrange SUV transfers?',
    answer:
      'Kullu–Manali Airport at Bhuntar (KUU) is 45.0 km away, roughly a 90-minute drive along the Kullu valley corridor. Guests can reserve our private chauffeur-driven SUV pickup or drop-off add-on (₹3,000 per stay) from Bhuntar Airport or the Manali Volvo bus stand directly to Kriday Villa’s gated compound.',
  },
  {
    id: 'faq-11',
    category: 'Location & Access',
    question: 'Is free private parking available on-site for SUVs and self-drive guests?',
    answer:
      'Yes. Kriday Villa provides complimentary 24/7 guarded, gated private parking inside our Duhangan Road estate with comfortable turning space for full-size SUVs. Unlike hillside properties requiring steep walks with suitcases, you drive directly up to our compound with prompt bell-desk luggage assistance to your suite.',
  },
  {
    id: 'faq-12',
    category: 'Dining & Seasons',
    question: 'Are rooms heated at Kriday Villa during Manali winter snowfall months?',
    answer:
      'Yes. All 12 cedar-lined suites feature climate-controlled room heating, thick layered Kullu wool throws, insulated timber paneling, and hot en-suite rain showers. Downstairs, our sunlit hearth dining hall is warmed by a classic cast-iron mountain wood stove, keeping Dec–Feb snow stays cozy indoors day and night.',
  },
  {
    id: 'faq-13',
    category: 'Dining & Seasons',
    question: 'What dining options and meal plans are available at Kriday Villa?',
    answer:
      'Guests can choose EP Room Only (+₹0, includes welcome Kahwa), CP Bed & Breakfast (+₹1,500 per room/night), or MAP Half-Board Breakfast & 3-Course Dinner (+₹3,600 per room/night). Our hearth kitchen serves Himachali Siddu, Chana Madra, curated Dham tastings (₹1,800 per guest), and popular Indian or continental comfort dishes.',
  },
  {
    id: 'faq-14',
    category: 'Dining & Seasons',
    question: 'Does Kriday Villa accommodate pure vegetarian, Jain, and senior or kid dietary needs?',
    answer:
      'Yes. Our culinary team prepares fresh pure vegetarian meals, dedicated Jain dishes without onion or garlic, and allergy-conscious plates on request. We also prepare light khichdi, clear mountain broths, and mild comfort bowls for seniors and young children, served in the dining hall or in-suite.',
  },
  {
    id: 'faq-15',
    category: 'Resort & Pool',
    question: 'Is Kriday Villa suited for a quiet workation in Manali with reliable Wi-Fi?',
    answer:
      'Yes. Every suite at Kriday Villa includes complimentary high-speed Wi-Fi, sunlit corner seating alcoves with tables for laptops, calm Jagatsukh orchard acoustics far from street horns, and artisanal tea or French-press coffee service. Extended workations of 3+ nights also save 10% automatically using direct promo code STAY3.',
  },
  {
    id: 'faq-16',
    category: 'Resort & Pool',
    question: 'What are Kriday Villa’s check-in, check-out, and evening bonfire hours?',
    answer:
      'Check-in at Kriday Villa begins at 2:00 PM onwards and check-out is by 11:00 AM. Our orchard lawns remain open daily from 6:00 AM to 10:30 PM, while private cedarwood bonfires paired with saffron Kashmiri Kahwa and roasted snacks can be reserved from 7:00 PM at ₹2,500 per stay.',
  },
  {
    id: 'faq-17',
    category: 'Direct Booking',
    question: 'How do direct booking promo codes KRIDAY10 and STAY3 save on Kriday Villa stays?',
    answer:
      'Booking directly on Kriday Villa’s website unlocks two privileges: enter KRIDAY10 for 10% off any 1+ night stay, or STAY3 for 10% off stays of 3 nights or longer. Both codes apply across room accommodation and selected meal plan totals before GST, with zero third-party OTA commission markups.',
  },
  {
    id: 'faq-18',
    category: 'Direct Booking',
    question: 'What GST rate applies to room bookings at Kriday Villa?',
    answer:
      'Because Garden Suites (₹3,000), Studio Suites (₹4,500), and Family Attics (₹7,500) are priced at or below ₹7,500 per night, individual room bookings fall within India’s 12% GST slab when the effective nightly room tariff stays ≤ ₹7,500. Full ₹58,000 estate buyouts and add-ons carry 18% GST.',
  },
  {
    id: 'faq-19',
    category: 'Direct Booking',
    question: 'What is Kriday Villa’s cancellation and advance payment policy for direct bookings?',
    answer:
      'Every direct suite reservation at Kriday Villa includes free cancellation up to 7 days prior to your scheduled check-in date. During direct booking, guests can choose between paying a convenient 30% reservation advance or requesting Pay at Property, keeping family and seasonal weather travel plans flexible.',
  },
  {
    id: 'faq-20',
    category: 'Location & Access',
    question: 'Why stay in Jagatsukh on Manali’s Left Bank instead of Mall Road or Old Manali?',
    answer:
      'Jagatsukh’s Left Bank road replaces Mall Road’s bumper-to-bumper traffic and Old Manali’s steep cobblestone alleys with orchard air, wide SUV access, and historic temple walks. From Kriday Villa, you reach Naggar Castle south in 30 minutes or Mall Road north in 20 minutes while sleeping undisturbed.',
  },
  {
    id: 'faq-21',
    category: 'Dining & Seasons',
    question: 'What is the best time of year to stay at Kriday Villa in Manali?',
    answer:
      'Kriday Villa shines across all five mountain seasons: Dec–Feb delivers fresh snowfall and cozy wood-stove dining; Mar–Apr brings spring apple blossoms; May–Jun offers crisp sunshine ideal for our outdoor pool; Jul–Sep drapes orchards in serene monsoon mist; and Oct–Nov reveals crystal-clear golden Himalayan vistas.',
  },
  {
    id: 'faq-22',
    category: 'Direct Booking',
    question: 'How do I contact Kriday Villa directly, and how does it compare with star-rated Manali hotels?',
    answer:
      'Call or WhatsApp our 24/7 concierge on +91 7650007000 or email reservations@kridayteaan.com. Registered with Himachal Tourism as a certified boutique resort, Kriday Villa does not claim a formal star plaque—yet offers 38–55 m² cedar suites, an outdoor pool, and attentive villa hosting at ₹3,000–₹7,500 tariffs.',
  },
];
