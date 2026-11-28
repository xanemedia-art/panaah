import { IMAGE_MANIFEST } from '../data/imageManifest';
import { GALLERY_ITEMS, PROPERTY_CONFIG, ROOMS, type RoomItem } from '../data/retreatData';
import { KRIDAY_FAQS } from '../data/seoContent';
import { getRouteMeta, toAbsoluteUrl, type RouteSeoMeta } from './routeMeta';

const DOMAIN = PROPERTY_CONFIG.domain.replace(/\/+$/, '');
const HOTEL_ID = `${DOMAIN}/#hotel`;
const WEBSITE_ID = `${DOMAIN}/#website`;

const STAYS_FAQ_IDS = new Set([
  'faq-01',
  'faq-03',
  'faq-04',
  'faq-05',
  'faq-06',
  'faq-07',
  'faq-17',
  'faq-18',
  'faq-19',
  'faq-22',
]);

const GUIDE_FAQ_IDS = new Set([
  'faq-02',
  'faq-08',
  'faq-09',
  'faq-10',
  'faq-11',
  'faq-12',
  'faq-13',
  'faq-14',
  'faq-20',
  'faq-21',
]);

function resolveImageUrl(rawPath: string): string {
  const entry = Object.hasOwn(IMAGE_MANIFEST, rawPath) ? IMAGE_MANIFEST[rawPath] : undefined;
  return toAbsoluteUrl(entry?.fallback ?? rawPath);
}

function buildHotelNode(): Record<string, unknown> {
  const prices = ROOMS.map((room) => room.pricePerNight);
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);
  const totalRooms = ROOMS.reduce((sum, room) => sum + room.inventoryCount, 0);

  return {
    '@type': ['Hotel', 'Organization'],
    '@id': HOTEL_ID,
    name: PROPERTY_CONFIG.displayName,
    description:
      'Himachal Tourism registered 12-key boutique mountain resort at 2,050m in Jagatsukh, Manali featuring cedar-crafted suites, seasonal outdoor freshwater swimming pool, hearth dining pavilion, and gated SUV parking.',
    url: `${DOMAIN}/`,
    telephone: PROPERTY_CONFIG.phone,
    email: PROPERTY_CONFIG.email,
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: PROPERTY_CONFIG.phone,
        email: PROPERTY_CONFIG.email,
        contactType: 'reservations',
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi'],
      },
    ],
    keywords: [
      'Kriday Villa Manali',
      'Boutique Resort in Manali',
      'Jagatsukh Resort with Outdoor Swimming Pool',
      'Suite Hotel in Manali',
      'Family Attic Suite Manali',
      'Secluded Mountain Resort Manali',
    ],
    knowsAbout: [
      'Boutique Hospitality in Manali',
      'Jagatsukh Left Bank Mountain Stays',
      'Seasonal Outdoor Swimming Pool Resort',
      'Family Attic Loft Suites',
      'Direct Hotel Reservations in Himachal Pradesh',
    ],
    priceRange: `₹${minPrice.toLocaleString('en-IN')} - ₹${maxPrice.toLocaleString('en-IN')}`,
    checkinTime: '14:00:00',
    checkoutTime: '11:00:00',
    numberOfRooms: totalRooms,
    currenciesAccepted: 'INR',
    paymentAccepted: 'Cash, Credit Card, Debit Card, UPI, Bank Transfer',
    image: [
      resolveImageUrl('/images/DSC_2564.jpg'),
      resolveImageUrl('/images/DSC_2484.jpg'),
      resolveImageUrl('/images/suite-balcony.jpg'),
      resolveImageUrl('/images/DSC_2498.jpg'),
    ],
    logo: {
      '@type': 'ImageObject',
      url: `${DOMAIN}/favicon.svg`,
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Duhangan Road, Jagatsukh',
      addressLocality: 'Manali',
      addressRegion: 'Himachal Pradesh',
      postalCode: '175143',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: PROPERTY_CONFIG.lat,
      longitude: PROPERTY_CONFIG.lng,
    },
    hasMap: PROPERTY_CONFIG.mapsPinUrl,
    sameAs: [PROPERTY_CONFIG.mapsPinUrl],
    amenityFeature: [
      { '@type': 'LocationFeatureSpecification', name: 'Outdoor Swimming Pool', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Free High-Speed Wi-Fi', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'On-Site Gated Parking', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Mountain Views', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Boutique Dining Pavilion', value: true },
      {
        '@type': 'LocationFeatureSpecification',
        name: 'Climate-Controlled Room Heating',
        value: true,
      },
      { '@type': 'LocationFeatureSpecification', name: 'Orchard & Garden Retreat', value: true },
      { '@type': 'LocationFeatureSpecification', name: '24/7 Boutique Concierge', value: true },
    ],
  };
}

function buildBreadcrumbNode(meta: RouteSeoMeta): Record<string, unknown> {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${meta.canonicalUrl}#breadcrumb`,
    itemListElement: meta.breadcrumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: toAbsoluteUrl(crumb.path),
    })),
  };
}

function buildRoomMteNode(room: RoomItem): Record<string, unknown> {
  const roomUrl = toAbsoluteUrl(`/rooms/${room.slug}`);
  const numericArea = Number.parseFloat(room.size);
  const bedCount = room.slug === 'family-attic' ? 2 : 1;

  return {
    '@type': ['HotelRoom', 'Product'],
    '@id': `${roomUrl}#room`,
    name: room.title,
    description: room.longDescription,
    url: roomUrl,
    sku: room.slug,
    brand: {
      '@type': 'Brand',
      name: PROPERTY_CONFIG.displayName,
    },
    image: room.gallery.map((src) => resolveImageUrl(src)),
    provider: { '@id': HOTEL_ID },
    containedInPlace: { '@id': HOTEL_ID },
    floorSize: {
      '@type': 'QuantitativeValue',
      value: Number.isFinite(numericArea) ? numericArea : 45,
      unitCode: 'MTK',
      unitText: 'm²',
    },
    occupancy: {
      '@type': 'QuantitativeValue',
      minValue: 1,
      maxValue: room.maxAdults + room.maxChildren,
      value: room.maxAdults + room.maxChildren,
      unitText: 'guests',
    },
    bed: {
      '@type': 'BedDetails',
      numberOfBeds: bedCount,
      typeOfBed: room.bed,
    },
    amenityFeature: room.inRoomFeatures.map((feature) => ({
      '@type': 'LocationFeatureSpecification',
      name: feature,
      value: true,
    })),
    offers: {
      '@type': 'Offer',
      url: `${DOMAIN}/book?room=${room.slug}`,
      priceCurrency: 'INR',
      price: String(room.pricePerNight),
      availability: 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
      seller: { '@id': HOTEL_ID },
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: String(room.pricePerNight),
        priceCurrency: 'INR',
        unitText: 'NIGHT',
      },
    },
  };
}

function buildFaqPageNode(
  pageUrl: string,
  items: typeof KRIDAY_FAQS
): Record<string, unknown> {
  return {
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faq`,
    mainEntity: items.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function buildRouteSchema(pathname: string): Record<string, unknown> {
  const meta = getRouteMeta(pathname);
  const hotelNode = buildHotelNode();
  const breadcrumbNode = buildBreadcrumbNode(meta);
  const graph: Record<string, unknown>[] = [];

  if (meta.path === '/') {
    graph.push(
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: `${DOMAIN}/`,
        name: PROPERTY_CONFIG.displayName,
        description: meta.description,
        publisher: { '@id': HOTEL_ID },
        potentialAction: {
          '@type': 'SearchAction',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: `${DOMAIN}/book?room={search_term_string}`,
          },
          'query-input': 'required name=search_term_string',
        },
      },
      hotelNode,
      {
        '@type': 'WebPage',
        '@id': `${DOMAIN}/#webpage`,
        url: `${DOMAIN}/`,
        name: meta.title,
        description: meta.description,
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': HOTEL_ID },
        breadcrumb: { '@id': `${meta.canonicalUrl}#breadcrumb` },
      },
      breadcrumbNode
    );
  } else if (meta.pageKind === 'room-detail' && meta.roomSlug) {
    const room = ROOMS.find((item) => item.slug === meta.roomSlug) ?? ROOMS[0];
    graph.push(hotelNode, buildRoomMteNode(room), breadcrumbNode);
  } else if (meta.path === '/rooms') {
    graph.push(
      hotelNode,
      {
        '@type': 'CollectionPage',
        '@id': `${meta.canonicalUrl}#collection`,
        name: meta.title,
        description: meta.description,
        url: meta.canonicalUrl,
        about: { '@id': HOTEL_ID },
        mainEntity: { '@id': `${meta.canonicalUrl}#itemlist` },
        breadcrumb: { '@id': `${meta.canonicalUrl}#breadcrumb` },
      },
      {
        '@type': 'ItemList',
        '@id': `${meta.canonicalUrl}#itemlist`,
        name: `${PROPERTY_CONFIG.displayName} Suites & Accommodations`,
        numberOfItems: ROOMS.length,
        itemListElement: ROOMS.map((room, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          url: toAbsoluteUrl(`/rooms/${room.slug}`),
          item: buildRoomMteNode(room),
        })),
      },
      breadcrumbNode
    );
  } else if (meta.path === '/faq') {
    graph.push(hotelNode, buildFaqPageNode(meta.canonicalUrl, KRIDAY_FAQS), breadcrumbNode);
  } else if (meta.path === '/stays-in-manali' || meta.path === '/manali-travel-guide') {
    const subsetIds = meta.path === '/stays-in-manali' ? STAYS_FAQ_IDS : GUIDE_FAQ_IDS;
    const subsetFaqs = KRIDAY_FAQS.filter((faq) => subsetIds.has(faq.id));

    graph.push(
      hotelNode,
      {
        '@type': 'Article',
        '@id': `${meta.canonicalUrl}#article`,
        headline: meta.title,
        description: meta.description,
        url: meta.canonicalUrl,
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': meta.canonicalUrl,
        },
        image: [meta.ogImage],
        datePublished: '2026-01-15',
        dateModified: '2026-11-27',
        author: { '@id': HOTEL_ID },
        publisher: { '@id': HOTEL_ID },
        about: { '@id': HOTEL_ID },
        inLanguage: 'en-IN',
      },
      buildFaqPageNode(meta.canonicalUrl, subsetFaqs),
      breadcrumbNode
    );
  } else if (meta.path === '/gallery') {
    graph.push(
      hotelNode,
      {
        '@type': 'ImageGallery',
        '@id': `${meta.canonicalUrl}#gallery`,
        name: meta.title,
        description: meta.description,
        url: meta.canonicalUrl,
        about: { '@id': HOTEL_ID },
        breadcrumb: { '@id': `${meta.canonicalUrl}#breadcrumb` },
        associatedMedia: GALLERY_ITEMS.map((item) => ({
          '@type': 'ImageObject',
          contentUrl: resolveImageUrl(item.src),
          name: item.caption,
          caption: item.caption,
          description: item.alt,
          representativeOfPage: item.span === 'hero',
        })),
      },
      breadcrumbNode
    );
  } else if (meta.path === '/contact') {
    graph.push(
      hotelNode,
      {
        '@type': 'ContactPage',
        '@id': `${meta.canonicalUrl}#contact`,
        name: meta.title,
        description: meta.description,
        url: meta.canonicalUrl,
        mainEntity: { '@id': HOTEL_ID },
        breadcrumb: { '@id': `${meta.canonicalUrl}#breadcrumb` },
      },
      breadcrumbNode
    );
  } else if (meta.path === '/about') {
    graph.push(
      hotelNode,
      {
        '@type': 'AboutPage',
        '@id': `${meta.canonicalUrl}#about`,
        name: meta.title,
        description: meta.description,
        url: meta.canonicalUrl,
        mainEntity: { '@id': HOTEL_ID },
        breadcrumb: { '@id': `${meta.canonicalUrl}#breadcrumb` },
      },
      breadcrumbNode
    );
  } else if (meta.path === '/book') {
    graph.push(
      hotelNode,
      {
        '@type': 'WebPage',
        '@id': `${meta.canonicalUrl}#book`,
        name: meta.title,
        description: meta.description,
        url: meta.canonicalUrl,
        about: { '@id': HOTEL_ID },
        breadcrumb: { '@id': `${meta.canonicalUrl}#breadcrumb` },
        potentialAction: {
          '@type': 'ReserveAction',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: `${DOMAIN}/book`,
            actionPlatform: [
              'http://schema.org/DesktopWebPlatform',
              'http://schema.org/MobileWebPlatform',
            ],
          },
        },
      },
      breadcrumbNode
    );
  } else if (meta.path === '/amenities') {
    graph.push(
      hotelNode,
      {
        '@type': 'WebPage',
        '@id': `${meta.canonicalUrl}#amenities`,
        name: meta.title,
        description: meta.description,
        url: meta.canonicalUrl,
        about: { '@id': HOTEL_ID },
        breadcrumb: { '@id': `${meta.canonicalUrl}#breadcrumb` },
      },
      breadcrumbNode
    );
  } else {
    graph.push(
      {
        '@type': 'WebPage',
        '@id': `${meta.canonicalUrl}#notfound`,
        name: meta.title,
        description: meta.description,
        url: meta.canonicalUrl,
        isPartOf: { '@id': WEBSITE_ID },
        breadcrumb: { '@id': `${meta.canonicalUrl}#breadcrumb` },
      },
      breadcrumbNode
    );
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function serializeJsonLd(schema: Record<string, unknown>): string {
  return JSON.stringify(schema).replace(/</g, '\\u003c');
}
