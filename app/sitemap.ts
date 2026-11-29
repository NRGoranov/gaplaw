import type { MetadataRoute } from 'next';
import { getInsights } from '@/lib/content';
import { locales } from '@/lib/i18n';

const baseUrl = 'https://www.gaplaw.eu';
const paths = ['', '/about', '/services', '/insights', '/contact', '/legal', '/privacy'];

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = locales.flatMap((locale) =>
    paths.map((path) => ({
      url: `${baseUrl}/${locale}${path}`,
      changeFrequency: 'monthly' as const,
      priority: path === '' ? 1 : 0.7,
    })),
  );

  const insights = locales.flatMap((locale) =>
    getInsights().map((insight) => ({
      url: `${baseUrl}/${locale}/insights/${insight.slug}`,
      lastModified: insight.date,
      changeFrequency: 'yearly' as const,
      priority: 0.5,
    })),
  );

  return [...pages, ...insights];
}
