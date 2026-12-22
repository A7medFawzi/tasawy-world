import fs from 'node:fs';
import path from 'node:path';
import type { Metadata, Viewport } from 'next';
import './fonts.css';
import './tokens.css';
import './globals.css';
import { ServiceWorkerRegister } from '@/components/ServiceWorkerRegister';
import { SyncBridge } from '@/components/Sync/SyncBridge';

// The home-screen icon is embedded in the page (a data: URI) instead of linked: iPhone fetches a linked
// apple-touch-icon in a separate request, which fails on a protected preview URL and then shows a letter.
const touchIcon = `data:image/png;base64,${fs.readFileSync(path.join(process.cwd(), 'public/art/brand/app-icon/apple-touch-icon.png')).toString('base64')}`;

export const metadata: Metadata = {
  title: 'عالم تَسَاوِي',
  description: 'مغامرة كبيرة مع ساوي وأصدقائه! يكتشف طفلك أسرار الكمبيوتر، ويبرمج ألعابه الخاصة، ويفهم الذكاء الاصطناعي، ويكبر واعيًا بالتكنولوجيا لا مجرد مستخدم لها.',
  icons: { icon: '/art/brand/logomark.webp', apple: touchIcon },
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
        <SyncBridge />
      </body>
    </html>
  );
}
