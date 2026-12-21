import type { Metadata } from 'next';
import { Onest, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { AppProviders } from '@/components/providers/AppProviders';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SITE_INFO } from '@/data/branches';

const onest = Onest({
  subsets: ['cyrillic', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-onest',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['cyrillic', 'latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_INFO.siteUrl),
  title: {
    default: 'Конвейерные ленты, приводные ремни и комплектующие | ООО «Русконбельт»',
    template: '%s | ООО «Русконбельт»',
  },
  description:
    'Производство конвейерных лент на заказ в Москве, поставка приводных ремней, цепей, мотор-барабанов Interroll, замков и выездной монтаж 24/7 по всей России.',
  alternates: {
    canonical: '/',
  },
  ...(process.env.PRIVATE_SITE === 'true'
    ? {
        robots: {
          index: false,
          follow: false,
          nocache: true,
          googleBot: {
            index: false,
            follow: false,
          },
        },
      }
    : {}),
  openGraph: {
    type: 'website',
    locale: 'ru_RU',
    siteName: 'ООО «Русконбельт»',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={`${onest.variable} ${jetbrainsMono.variable}`}>
      <body className="flex min-h-screen flex-col antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-[#006FAE] focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Перейти к основному содержимому
        </a>
        <AppProviders>
          <SiteHeader />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </AppProviders>
      </body>
    </html>
  );
}
