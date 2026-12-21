import type { Metadata, Viewport } from 'next';
import './fonts.css';
import './tokens.css';
import './globals.css';
import { ServiceWorkerRegister } from '@/components/ServiceWorkerRegister';

export const metadata: Metadata = {
  title: 'عالم تَسَاوِي',
  description: 'منصة تَسَاوِي المجانية لتعليم الأطفال من ٦ إلى ١٢ سنة.',
  icons: { icon: '/art/brand/logomark.webp', apple: '/art/brand/app-icon/apple-touch-icon.png' },
  manifest: '/manifest.webmanifest',
  appleWebApp: { capable: true, title: 'عالم تساوي', statusBarStyle: 'default' },
  // No indexing of kids' pages by search engines until launch.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: '#F8F6FC',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        {children}
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}
