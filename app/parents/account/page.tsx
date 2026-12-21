import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { ParentsApp } from '@/components/ParentsArea/ParentsApp';
import { SIGNUP_ENABLED } from '@/lib/features';
import { uiText } from '@/lib/ui-texts';
import styles from '@/components/Parents/Parents.module.css';

export const metadata: Metadata = { title: 'ركن الأهل · عالم تَسَاوِي', robots: { index: false } };

/** The account settings page shell: for now only the small «تثبيت التطبيق» pointer (board Parents-7-Account), shown to everyone. */
export default function ParentsAccountPage() {
  if (SIGNUP_ENABLED) {
    return (
      <Suspense>
        <ParentsApp initial="account" />
      </Suspense>
    );
  }
  return (
    <main className={`tasawi-parents ${styles.page}`}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <h1>ركن الأهل</h1>
          <Link href="/parents" className={styles.back}>
            العودة
          </Link>
        </div>
        <section className={styles.pointerCard} aria-labelledby="pointer-title">
          <h2 id="pointer-title">{uiText('Parents-7-Account', 'عنوان البطاقة')}</h2>
          <p>{uiText('Parents-7-Account', 'سطر البطاقة')}</p>
        </section>
      </div>
    </main>
  );
}
