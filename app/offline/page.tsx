import type { Metadata } from 'next';
import { OfflinePanel } from '@/components/Offline/OfflinePanel';

export const metadata: Metadata = { title: 'عالم تَسَاوِي', robots: { index: false } };

/** The page the service worker shows for a lesson that is not on the device while there is no connection. */
export default function OfflinePage() {
  return (
    <main className="tasawi-kids">
      <OfflinePanel />
    </main>
  );
}
