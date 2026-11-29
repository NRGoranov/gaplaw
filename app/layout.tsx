import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { Cormorant_Garamond, Source_Sans_3 } from 'next/font/google';
import './globals.css';
import { PaletteProvider } from '@/components/providers/PaletteProvider';
import { OrganizationSchema } from '@/components/SEO/OrganizationSchema';
import { ScrollToTop } from '@/components/ui/ScrollToTop';
import { firm } from '@/lib/content';

const sourceSans = Source_Sans_3({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-sans',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin', 'cyrillic'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.gaplaw.eu'),
  title: {
    default: `${firm.shortName} | ${firm.names.bg}`,
    template: '%s',
  },
  description: firm.footerBlurb.bg,
  icons: {
    icon: [{ url: '/logo_temp.png', type: 'image/png' }],
    apple: [{ url: '/logo_temp.png', type: 'image/png' }],
    shortcut: '/logo_temp.png',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const lang = headers().get('x-locale') === 'en' ? 'en' : 'bg';

  return (
    <html
      lang={lang}
      className={`${sourceSans.variable} ${cormorant.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-background font-sans text-text-primary antialiased">
        <PaletteProvider>
          <OrganizationSchema />
          {children}
          <ScrollToTop label={lang === 'en' ? 'Back to top' : 'Върни се в началото'} />
        </PaletteProvider>
      </body>
    </html>
  );
}
