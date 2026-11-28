import { IMAGE_MANIFEST } from '../data/imageManifest';
import { PROPERTY_CONFIG, ROOMS } from '../data/retreatData';
import { KRIDAY_FAQS } from '../data/seoContent';

export interface BreadcrumbCrumb {
  name: string;
  path: string;
}

export type RoutePageKind =
  | 'home'
  | 'about'
  | 'amenities'
  | 'rooms'
  | 'room-detail'
  | 'gallery'
  | 'contact'
  | 'book'
  | 'article'
  | 'faq'
  | 'not-found';

export interface RouteSeoMeta {
  path: string;
  title: string;
  description: string;
  canonicalUrl: string;
  ogType: 'website' | 'article';
  ogImage: string;
  ogImagePath: string;
  ogImageAlt: string;
  ogImageWidth: number;
  ogImageHeight: number;
  robots: 'index, follow' | 'noindex, follow';
  markdownPath: string;
  breadcrumbs: BreadcrumbCrumb[];
  pageKind: RoutePageKind;
  roomSlug?: string;
}

const DOMAIN = PROPERTY_CONFIG.domain.replace(/\/+$/, '');

const studioSuite = ROOMS.find((room) => room.slug === 'studio-suites') ?? ROOMS[0];
const gardenSuite = ROOMS.find((room) => room.slug === 'garden-suite') ?? ROOMS[1];
const familyAttic = ROOMS.find((room) => room.slug === 'family-attic') ?? ROOMS[2];

function formatInr(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function resolveOgImage(rawImagePath: string): {
  ogImage: string;
  ogImagePath: string;
  ogImageWidth: number;
  ogImageHeight: number;
} {
  const entry = Object.hasOwn(IMAGE_MANIFEST, rawImagePath)
    ? IMAGE_MANIFEST[rawImagePath]
    : IMAGE_MANIFEST['/images/DSC_2564.jpg'];

  const ogImagePath = entry?.fallback ?? rawImagePath;
  return {
    ogImage: `${DOMAIN}${ogImagePath}`,
    ogImagePath,
    ogImageWidth: entry?.width ?? 1280,
    ogImageHeight: entry?.height ?? 853,
  };
}

export function toAbsoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const clean = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return clean === '/' ? `${DOMAIN}/` : `${DOMAIN}${clean}`;
}

export function normalizePathname(rawPathname: string): string {
  const withoutQuery = rawPathname.split(/[?#]/)[0] || '/';
  const collapsed = withoutQuery.replace(/\/{2,}/g, '/');
  if (collapsed === '/' || collapsed === '/index.html') return '/';
  const stripped = collapsed.replace(/\/+$/, '');
  return stripped || '/';
}

function buildRouteEntry(config: {
  path: string;
  title: string;
  description: string;
  ogType: 'website' | 'article';
  rawImage: string;
  ogImageAlt: string;
  robots: 'index, follow' | 'noindex, follow';
  breadcrumbs: BreadcrumbCrumb[];
  pageKind: RoutePageKind;
  roomSlug?: string;
}): RouteSeoMeta {
  const imageMeta = resolveOgImage(config.rawImage);
  const canonicalUrl = config.path === '/' ? `${DOMAIN}/` : `${DOMAIN}${config.path}`;
  const markdownPath =
    config.path === '/'
      ? '/index.md'
      : config.path === '/404'
        ? '/404.md'
        : `${config.path}/index.md`;

  return {
    path: config.path,
    title: config.title,
    description: config.description,
    canonicalUrl,
    ogType: config.ogType,
    ogImage: imageMeta.ogImage,
    ogImagePath: imageMeta.ogImagePath,
    ogImageAlt: config.ogImageAlt,
    ogImageWidth: imageMeta.ogImageWidth,
    ogImageHeight: imageMeta.ogImageHeight,
    robots: config.robots,
    markdownPath,
    breadcrumbs: config.breadcrumbs,
    pageKind: config.pageKind,
    roomSlug: config.roomSlug,
  };
}

const ROUTE_META_LIST: RouteSeoMeta[] = [
  buildRouteEntry({
    path: '/',
    title: `${PROPERTY_CONFIG.displayName} | Boutique Resort & Pool in Jagatsukh, Manali`,
    description: `12-key boutique resort at 2,050m in Jagatsukh, Manali with cedar suites from ${formatInr(gardenSuite.pricePerNight)}/night, seasonal outdoor pool, hearth dining & gated SUV parking.`,
    ogType: 'website',
    rawImage: '/images/DSC_2564.jpg',
    ogImageAlt:
      'Three-story carved timber chalet and orchard pavilion at Kriday Villa in Jagatsukh, Manali',
    robots: 'index, follow',
    breadcrumbs: [{ name: 'Home', path: '/' }],
    pageKind: 'home',
  }),
  buildRouteEntry({
    path: '/about',
    title: `Our Story & Timber Heritage | ${PROPERTY_CONFIG.displayName} Jagatsukh, Manali`,
    description: `Discover how ${PROPERTY_CONFIG.displayName} grew from a Left Bank estate into a 12-key Himachal Tourism registered boutique resort in Jagatsukh, Manali at 2,050m.`,
    ogType: 'website',
    rawImage: '/images/suite-balcony.jpg',
    ogImageAlt:
      'Timber balconies and Himalayan peaks visible from Kriday Villa orchard estate in Jagatsukh',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Our Story', path: '/about' },
    ],
    pageKind: 'about',
  }),
  buildRouteEntry({
    path: '/amenities',
    title: `Outdoor Pool, Hearth Dining & Amenities | ${PROPERTY_CONFIG.displayName} Manali`,
    description: `Explore ${PROPERTY_CONFIG.displayName}’s seasonal outdoor freshwater pool, mountain views, hearth dining hall, orchard lawns, gated SUV parking & 24/7 host desk.`,
    ogType: 'website',
    rawImage: '/images/DSC_2498.jpg',
    ogImageAlt:
      'Vaulted mountain hearth dining pavilion with cast-iron stove at Kriday Villa, Manali',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Amenities', path: '/amenities' },
    ],
    pageKind: 'amenities',
  }),
  buildRouteEntry({
    path: '/rooms',
    title: `Cedar Suites & Family Attic Rooms | ${PROPERTY_CONFIG.displayName} Manali`,
    description: `Compare 12 cedar suites at ${PROPERTY_CONFIG.displayName} Jagatsukh, Manali: Garden Suites from ${formatInr(gardenSuite.pricePerNight)}, Studio Suites from ${formatInr(studioSuite.pricePerNight)} & Family Attics from ${formatInr(familyAttic.pricePerNight)}/night.`,
    ogType: 'website',
    rawImage: '/images/DSC_2484.jpg',
    ogImageAlt:
      'Coffered timber Studio Suite with king bed and corner valley balcony at Kriday Villa',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Rooms & Suites', path: '/rooms' },
    ],
    pageKind: 'rooms',
  }),
  buildRouteEntry({
    path: '/rooms/studio-suites',
    title: `${studioSuite.title} with Valley Balcony | ${PROPERTY_CONFIG.displayName} Manali`,
    description: `Reserve a ${studioSuite.size} Studio Suite at ${PROPERTY_CONFIG.displayName} Jagatsukh from ${formatInr(studioSuite.pricePerNight)}/night. King bed, private valley balcony, coffered cedar ceiling & heating.`,
    ogType: 'website',
    rawImage: studioSuite.image,
    ogImageAlt:
      'Studio Suite at Kriday Villa featuring coffered cedar ceiling, king bed and corner balcony',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Rooms & Suites', path: '/rooms' },
      { name: studioSuite.title, path: '/rooms/studio-suites' },
    ],
    pageKind: 'room-detail',
    roomSlug: studioSuite.slug,
  }),
  buildRouteEntry({
    path: '/rooms/garden-suite',
    title: `${gardenSuite.title} Facing Orchard & Pool | ${PROPERTY_CONFIG.displayName} Manali`,
    description: `Stay in a ${gardenSuite.size} Garden Suite at ${PROPERTY_CONFIG.displayName} Manali from ${formatInr(gardenSuite.pricePerNight)}/night. Queen bed, sunlit orchard veranda, winter heating & outdoor pool access.`,
    ogType: 'website',
    rawImage: gardenSuite.image,
    ogImageAlt:
      'Garden Suite at Kriday Villa with warm timber interiors facing Jagatsukh apple orchards',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Rooms & Suites', path: '/rooms' },
      { name: gardenSuite.title, path: '/rooms/garden-suite' },
    ],
    pageKind: 'room-detail',
    roomSlug: gardenSuite.slug,
  }),
  buildRouteEntry({
    path: '/rooms/family-attic',
    title: `${familyAttic.title} Loft for Six Guests | ${PROPERTY_CONFIG.displayName} Manali`,
    description: `Book our ${familyAttic.size} honey-pine Family Attic at ${PROPERTY_CONFIG.displayName} Jagatsukh from ${formatInr(familyAttic.pricePerNight)}/night. Sleeps up to 6 with gabled forest views & room heating.`,
    ogType: 'website',
    rawImage: familyAttic.image,
    ogImageAlt:
      'Pitched honey-pine Family Attic loft suite framing Manali deodar slopes at Kriday Villa',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Rooms & Suites', path: '/rooms' },
      { name: familyAttic.title, path: '/rooms/family-attic' },
    ],
    pageKind: 'room-detail',
    roomSlug: familyAttic.slug,
  }),
  buildRouteEntry({
    path: '/gallery',
    title: `Estate, Pool & Suite Photo Gallery | ${PROPERTY_CONFIG.displayName} Manali`,
    description: `Browse photographs of ${PROPERTY_CONFIG.displayName}’s carved timber balconies, orchard grounds, hearth dining pavilion, Kashmiri Kahwa alcove & suites in Jagatsukh.`,
    ogType: 'website',
    rawImage: '/images/suite-balcony.jpg',
    ogImageAlt:
      'Carved timber balconies and snow-lined Himalayan vista at Kriday Villa, Jagatsukh',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Gallery', path: '/gallery' },
    ],
    pageKind: 'gallery',
  }),
  buildRouteEntry({
    path: '/contact',
    title: `Location, GPS Pin & 24/7 Concierge | ${PROPERTY_CONFIG.displayName} Manali`,
    description: `Find ${PROPERTY_CONFIG.displayName} on Duhangan Road, Jagatsukh (${PROPERTY_CONFIG.coordinatesDisplay}). View drive times to Mall Road & Atal Tunnel or call ${PROPERTY_CONFIG.phone}.`,
    ogType: 'website',
    rawImage: '/images/DSC_2564.jpg',
    ogImageAlt:
      'Kriday Villa gated estate grounds and orchard entrance on Duhangan Road, Jagatsukh',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Location & Contact', path: '/contact' },
    ],
    pageKind: 'contact',
  }),
  buildRouteEntry({
    path: '/book',
    title: `Book Direct & Save 10% (KRIDAY10) | ${PROPERTY_CONFIG.displayName} Manali`,
    description: `Reserve directly at ${PROPERTY_CONFIG.displayName} Manali from ${formatInr(gardenSuite.pricePerNight)}/night. Use KRIDAY10 or STAY3 for 10% off, choose EP/CP/MAP meals & 7-day free cancellation.`,
    ogType: 'website',
    rawImage: '/images/DSC_2409.jpg',
    ogImageAlt:
      'Morning Kashmiri Kahwa served on a sunlit cedar balcony at Kriday Villa, Jagatsukh',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Book Direct', path: '/book' },
    ],
    pageKind: 'book',
  }),
  buildRouteEntry({
    path: '/stays-in-manali',
    title: `Best Boutique Stays in Manali Compared | ${PROPERTY_CONFIG.displayName} Guide`,
    description: `Compare Manali boutique resorts with pool, cedar suites & family lofts. See verified ${formatInr(gardenSuite.pricePerNight)}–${formatInr(familyAttic.pricePerNight)} tariffs, 12% GST slab clarity & Left Bank calm.`,
    ogType: 'article',
    rawImage: '/images/DSC_2564.jpg',
    ogImageAlt:
      'Kriday Villa boutique resort architecture and landscaped orchard grounds in Jagatsukh, Manali',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Stays in Manali', path: '/stays-in-manali' },
    ],
    pageKind: 'article',
  }),
  buildRouteEntry({
    path: '/manali-travel-guide',
    title: `Manali Seasons & Jagatsukh Travel Guide | ${PROPERTY_CONFIG.displayName}`,
    description: `Plan Manali by season: snowfall, apple blossoms, summer pool months, monsoon calm & autumn skies. Compare Jagatsukh Left Bank vs Mall Road & Old Manali.`,
    ogType: 'article',
    rawImage: '/images/suite-balcony.jpg',
    ogImageAlt:
      'Seasonal Himalayan horizon framed from Kriday Villa balconies in Jagatsukh, Manali',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Manali Travel Guide', path: '/manali-travel-guide' },
    ],
    pageKind: 'article',
  }),
  buildRouteEntry({
    path: '/faq',
    title: `Frequently Asked Questions & Policies | ${PROPERTY_CONFIG.displayName} Manali`,
    description: `Read ${KRIDAY_FAQS.length} verified answers on ${PROPERTY_CONFIG.displayName} Jagatsukh: ${formatInr(gardenSuite.pricePerNight)}–${formatInr(familyAttic.pricePerNight)} suite rates, outdoor pool season, winter heating, Jain dining & Atal Tunnel drives.`,
    ogType: 'website',
    rawImage: '/images/DSC_2409.jpg',
    ogImageAlt:
      'Veranda tea alcove overlooking Jagatsukh pine valleys at Kriday Villa, Manali',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'FAQ', path: '/faq' },
    ],
    pageKind: 'faq',
  }),
  buildRouteEntry({
    path: '/privacy',
    title: `Guest Privacy & Cancellation Policy | ${PROPERTY_CONFIG.displayName} Manali`,
    description: `Read ${PROPERTY_CONFIG.displayName}’s direct booking privacy policy, mandatory guest ID check-in compliance, 7-day free cancellation rules, and concierge data care.`,
    ogType: 'website',
    rawImage: '/images/DSC_2350.jpg',
    ogImageAlt:
      'Sunlit corner veranda seating inside Kriday Villa in Jagatsukh, Manali',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Privacy Policy', path: '/privacy' },
    ],
    pageKind: 'about',
  }),
  buildRouteEntry({
    path: '/404',
    title: `Page Not Found on Mountain Trail | ${PROPERTY_CONFIG.displayName} Manali`,
    description: `This mountain path does not exist at ${PROPERTY_CONFIG.displayName}. Return to our Jagatsukh, Manali resort homepage, explore 12 cedar suites, or reserve your stay.`,
    ogType: 'website',
    rawImage: '/images/DSC_2564.jpg',
    ogImageAlt: 'Kriday Villa boutique mountain resort in Jagatsukh, Manali',
    robots: 'noindex, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Page Not Found', path: '/404' },
    ],
    pageKind: 'not-found',
  }),
];

const ROUTE_META_MAP = new Map<string, RouteSeoMeta>(
  ROUTE_META_LIST.map((entry) => [entry.path, entry])
);

const NOT_FOUND_META = ROUTE_META_MAP.get('/404')!;

export const ALL_PRERENDER_ROUTES: readonly RouteSeoMeta[] = ROUTE_META_LIST;

export const INDEXABLE_ROUTES: readonly RouteSeoMeta[] = ROUTE_META_LIST.filter(
  (entry) => entry.path !== '/404' && entry.robots === 'index, follow'
);

export function getRouteMeta(pathname: string): RouteSeoMeta {
  const normalized = normalizePathname(pathname);
  return ROUTE_META_MAP.get(normalized) ?? NOT_FOUND_META;
}
