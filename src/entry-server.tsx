import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppContent } from './App';
import { IMAGE_MANIFEST } from './data/imageManifest';
import {
  AMENITIES,
  BOOKING_ADDONS,
  GALLERY_ITEMS,
  HERO_SLIDES,
  MEAL_PLANS,
  NEARBY_LANDMARKS,
  PROPERTY_CONFIG,
  ROOMS,
  STORY_BEATS,
  STORY_STATS,
} from './data/retreatData';
import {
  AREA_COMPARISON,
  DIRECT_BOOKING_BENEFITS,
  KRIDAY_FAQS,
  SEASONAL_CALENDAR,
  STAY_COMPARISON_MATRIX,
  TRAVELER_INTENTS,
} from './data/seoContent';
import {
  ALL_PRERENDER_ROUTES,
  INDEXABLE_ROUTES,
  getRouteMeta,
  type RouteSeoMeta,
} from './seo/routeMeta';
import { buildRouteSchema, serializeJsonLd } from './seo/schemaGraph';

export interface RenderedRouteResult {
  html: string;
  meta: RouteSeoMeta;
  schema: Record<string, unknown>;
}

export function renderRoute(pathname: string): RenderedRouteResult {
  const meta = getRouteMeta(pathname);
  const schema = buildRouteSchema(pathname);
  const html = renderToString(
    <StaticRouter location={pathname}>
      <AppContent />
    </StaticRouter>
  );

  return { html, meta, schema };
}

export function getPrerenderData() {
  return {
    PROPERTY_CONFIG,
    HERO_SLIDES,
    STORY_STATS,
    STORY_BEATS,
    AMENITIES,
    MEAL_PLANS,
    ROOMS,
    BOOKING_ADDONS,
    NEARBY_LANDMARKS,
    GALLERY_ITEMS,
    IMAGE_MANIFEST,
    STAY_COMPARISON_MATRIX,
    TRAVELER_INTENTS,
    SEASONAL_CALENDAR,
    AREA_COMPARISON,
    DIRECT_BOOKING_BENEFITS,
    KRIDAY_FAQS,
    ALL_PRERENDER_ROUTES,
    INDEXABLE_ROUTES,
    getRouteMeta,
    buildRouteSchema,
    serializeJsonLd,
  };
}
