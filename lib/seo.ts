import type { Metadata } from 'next';
import { defaultLocale, localizePath, type Locale } from '@/lib/i18n';

export const pageMeta = (
  locale: Locale,
  path: string,
  title: string,
  description: string,
): Metadata => ({
  title,
  description,
  alternates: {
    canonical: localizePath(locale, path),
    languages: {
      bg: localizePath('bg', path),
      en: localizePath('en', path),
      'x-default': localizePath(defaultLocale, path),
    },
  },
});
