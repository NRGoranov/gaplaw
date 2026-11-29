import type { ReactNode } from 'react';
import Link from 'next/link';
import type { Locale } from '@/lib/i18n';
import { getUi, localizePath } from '@/lib/i18n';

interface ServiceCardProps {
  title: string;
  description: string;
  locale: Locale;
  icon?: ReactNode;
}

export const ServiceCard = ({ title, description, icon, locale }: ServiceCardProps) => {
  const t = getUi(locale);

  return (
    <div className="rounded-2xl border border-white/10 bg-surface/90 p-6 shadow-glow backdrop-blur">
      {icon ? (
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-subtle text-primary-dark">
          {icon}
        </div>
      ) : null}
      <h3 className="text-xl font-semibold text-text-primary">{title}</h3>
      <p className="mt-2 text-sm text-text-muted">{description}</p>
      <Link
        href={localizePath(locale, '/services')}
        className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-primary-dark"
      >
        {t.learnMore}
      </Link>
    </div>
  );
};
