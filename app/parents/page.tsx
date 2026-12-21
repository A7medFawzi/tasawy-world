import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { ParentsApp } from '@/components/ParentsArea/ParentsApp';
import { SIGNUP_ENABLED } from '@/lib/features';
import { InstallCard } from '@/components/Parents/InstallCard';
import styles from '@/components/Parents/Parents.module.css';

export const metadata: Metadata = { title: 'ركن الأهل · عالم تَسَاوِي', robots: { index: false } };

/**
 * The parents' area shell. Accounts, child profiles and the rest arrive with build step 5; for now this page is
 * only the home of the install card (boards Inst-1 and Inst-2). It has no data and no sign-in.
 */
export default function ParentsPage() {
  if (SIGNUP_ENABLED) {
    return (
      <Suspense>
        <ParentsApp />
      </Suspense>
    );
  }
  return (
    <main className={`tasawi-parents ${styles.page}`}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <h1>ركن الأهل</h1>
          <Link href="/map/1" className={styles.back}>
            العودة للأطفال
          </Link>
        </div>
        <InstallCard />
      </div>
    </main>
  );
}
