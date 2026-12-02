import type { Metadata, Viewport } from 'next';
import './fonts.css';
import './tokens.css';
import './globals.css';

export const metadata: Metadata = {
  title: 'عالم تَسَاوِي',
  description: 'منصة تَسَاوِي المجانية لتعليم الأطفال من ٦ إلى ١٢ سنة.',
  icons: { icon: '/art/brand/logomark.webp' },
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
      <body>{children}</body>
    </html>
  );
}
