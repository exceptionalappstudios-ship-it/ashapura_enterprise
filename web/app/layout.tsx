import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import { fontVars } from './fonts';
import { brand } from '@/lib/site';
import { Sprite } from '@/components/brand';
import Effects from '@/components/Effects';

export const SITE_URL = (process.env.SITE_URL || 'https://exceptionalappstudios-ship-it.github.io/ashapura_enterprise/').replace(/\/?$/, '/');

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  openGraph: { type: 'website', siteName: brand.name, images: [{ url: SITE_URL + 'assets/img/og-image.jpg', width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image', images: [SITE_URL + 'assets/img/og-image.jpg'] },
  ...(process.env.NEXT_PUBLIC_NOINDEX ? { robots: { index: false, follow: false } } : {}),
  icons: { icon: { url: SITE_URL + 'favicon.png', type: 'image/png' }, apple: SITE_URL + 'apple-touch-icon.png' },
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: '#25140F' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={fontVars}>
      <body>
        <Sprite />
        {children}
        <Effects />
      </body>
    </html>
  );
}
