import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getInsightBySlug } from '@/lib/content';
import { defaultLocale, isLocale, locales } from '@/lib/i18n';

const staticPaths = new Set(['about', 'services', 'insights', 'contact', 'legal', 'privacy']);

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Keep sitemap/robots/verification out of locale rewrites — GSC often fails when they pass through middleware.
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname === '/sitemap.xml' ||
    pathname === '/robots.txt' ||
    /^\/google[\w-]+\.html$/i.test(pathname) ||
    pathname.includes('.') // static files
  ) {
    return NextResponse.next();
  }

  const parts = pathname.split('/').filter(Boolean);
  const segment = parts[0];
  if (segment && isLocale(segment)) {
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set('x-locale', segment);
    return NextResponse.next({ request: { headers: requestHeaders } });
  }

  const known =
    pathname === '/' ||
    (parts.length === 1 && staticPaths.has(parts[0])) ||
    (parts.length === 2 && parts[0] === 'insights' && Boolean(getInsightBySlug(parts[1])));

  if (known) {
    const url = request.nextUrl.clone();
    url.pathname = `/${defaultLocale}${pathname === '/' ? '' : pathname}`;
    return NextResponse.redirect(url, 301);
  }

  // Unknown path without a locale must not match /[locale] as a fake locale.
  const missing = request.nextUrl.clone();
  missing.pathname = `/${defaultLocale}/__not_found__`;
  return NextResponse.rewrite(missing);
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|google[^/]+\\.html|.*\\.(?:png|jpg|jpeg|gif|webp|svg|ico|css|js|map|txt|xml)$).*)',
  ],
};

// Ensure locales are referenced for tree-shaking clarity
void locales;
