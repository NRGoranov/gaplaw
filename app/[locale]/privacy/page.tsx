import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { NoticeView } from '@/components/legal/NoticeView';
import { isLocale, type Locale } from '@/lib/i18n';
import { getPrivacyNotice } from '@/lib/notices';

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Metadata {
  if (!isLocale(params.locale)) return {};
  const doc = getPrivacyNotice(params.locale);
  return { title: doc.title, description: doc.description };
}

export default function PrivacyPage({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale as Locale;
  return <NoticeView doc={getPrivacyNotice(locale)} />;
}
