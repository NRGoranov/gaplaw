import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { NoticeView } from '@/components/legal/NoticeView';
import { isLocale, type Locale } from '@/lib/i18n';
import { getLegalNotice } from '@/lib/notices';

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Metadata {
  if (!isLocale(params.locale)) return {};
  const doc = getLegalNotice(params.locale);
  return { title: doc.title, description: doc.description };
}

export default function LegalNoticePage({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale as Locale;
  return <NoticeView doc={getLegalNotice(locale)} />;
}
