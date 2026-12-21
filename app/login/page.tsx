import type { Metadata } from 'next';
import Link from 'next/link';
import styles from '@/components/Signup/Signup.module.css';

export const metadata: Metadata = { title: 'الدخول · عالم تَسَاوِي', robots: { index: false } };

/** Parent sign-in is not designed yet (no board): the founder will send it. Until then this page only points back. */
export default function LoginPage() {
  return (
    <main className={`tasawi-parents ${styles.closed}`}>
      <h1 className={styles.srOnly}>عالم تَسَاوِي</h1>
      <p>TODO(content)</p>
      <Link href="/map/1" className={styles.back}>
        العودة للأطفال
      </Link>
    </main>
  );
}
