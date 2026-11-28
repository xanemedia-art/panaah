import { next, rewrite } from '@vercel/functions';

const MARKDOWN_TWINS: Readonly<Record<string, string>> = {
  '/': '/index.md',
  '/about': '/about/index.md',
  '/amenities': '/amenities/index.md',
  '/rooms': '/rooms/index.md',
  '/rooms/studio-suites': '/rooms/studio-suites/index.md',
  '/rooms/garden-suite': '/rooms/garden-suite/index.md',
  '/rooms/family-attic': '/rooms/family-attic/index.md',
  '/gallery': '/gallery/index.md',
  '/contact': '/contact/index.md',
  '/book': '/book/index.md',
  '/stays-in-manali': '/stays-in-manali/index.md',
  '/manali-travel-guide': '/manali-travel-guide/index.md',
  '/faq': '/faq/index.md',
  '/privacy': '/privacy/index.md',
  '/404': '/404.md',
};

function parseQualityValue(rawParams: string[]): number {
  for (const param of rawParams) {
    const trimmed = param.trim().toLowerCase();
    if (trimmed.startsWith('q=')) {
      const value = Number.parseFloat(trimmed.slice(2));
      if (Number.isFinite(value) && value >= 0 && value <= 1) {
        return value;
      }
      return 0;
    }
  }
  return 1;
}

function prefersMarkdown(acceptHeader: string | null): boolean {
  if (!acceptHeader) return false;

  let markdownQuality = 0;
  let hasExplicitMarkdown = false;
  let htmlQuality = 0;

  for (const entry of acceptHeader.split(',')) {
    const parts = entry.trim().split(';');
    const mediaType = parts[0]?.trim().toLowerCase();
    if (!mediaType) continue;

    const quality = parseQualityValue(parts.slice(1));
    if (mediaType === 'text/markdown') {
      hasExplicitMarkdown = true;
      markdownQuality = Math.max(markdownQuality, quality);
    } else if (mediaType === 'text/html' || mediaType === 'application/xhtml+xml') {
      htmlQuality = Math.max(htmlQuality, quality);
    }
  }

  return hasExplicitMarkdown && markdownQuality > 0 && markdownQuality >= htmlQuality;
}

function normalizeRoutePath(pathname: string): string {
  const collapsed = pathname.replace(/\/{2,}/g, '/');
  if (collapsed === '/' || collapsed === '/index.html') return '/';
  return collapsed.replace(/\/+$/, '') || '/';
}

export default function proxy(request: Request): Response {
  const method = request.method.toUpperCase();
  if (method !== 'GET' && method !== 'HEAD') {
    return next();
  }

  const acceptHeader = request.headers.get('accept');
  if (!prefersMarkdown(acceptHeader)) {
    return next({
      headers: {
        Vary: 'Accept',
      },
    });
  }

  const url = new URL(request.url);
  const normalizedPath = normalizeRoutePath(url.pathname);

  if (Object.hasOwn(MARKDOWN_TWINS, normalizedPath)) {
    const targetUrl = new URL(request.url);
    targetUrl.pathname = MARKDOWN_TWINS[normalizedPath];

    return rewrite(targetUrl, {
      headers: {
        'Content-Type': 'text/markdown; charset=utf-8',
        Vary: 'Accept',
      },
    });
  }

  return new Response(
    [
      '# 404 — Page Not Found (Kriday Villa, Jagatsukh, Manali)',
      '',
      `The requested path \`${normalizedPath}\` does not exist on https://www.kridayteaan.com.`,
      '',
      '## Verified Resources',
      '- LLMs Index: https://www.kridayteaan.com/llms.txt',
      '- Complete Fact Sheet: https://www.kridayteaan.com/llms-full.txt',
      '- XML Sitemap: https://www.kridayteaan.com/sitemap.xml',
      '- Suites & Tariffs: https://www.kridayteaan.com/rooms/index.md',
      '- Direct Booking: https://www.kridayteaan.com/book/index.md',
      '',
    ].join('\n'),
    {
      status: 404,
      headers: {
        'Content-Type': 'text/markdown; charset=utf-8',
        Vary: 'Accept',
      },
    }
  );
}
