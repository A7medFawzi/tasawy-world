import type { Metadata } from 'next';
import Link from 'next/link';
import { SIGNUP_ENABLED } from '@/lib/features';
import { SignupFlow } from '@/components/Signup/SignupFlow';
import styles from '@/components/Signup/Signup.module.css';

export const metadata: Metadata = { title: 'إنشاء حساب العائلة · عالم تَسَاوِي', robots: { index: false } };

/**
 * Sign-up, 4 steps (boards Signup-1..4 and M-Signup-1..4). Closed unless NEXT_PUBLIC_SIGNUP_ENABLED=true
 * (CLAUDE.md §3.11); guest mode is unaffected either way.
 */
export default function SignupPage() {
  if (!SIGNUP_ENABLED) {
    // TODO(content): the «التسجيل مقفول حاليًا» text is not in the scripts doc yet (founder will add it).
    return (
      <main className={`tasawi-parents ${styles.closed}`}>
        <h1 className={styles.srOnly}>عالم تَسَاوِي</h1>
        <p data-testid="signup-closed">TODO(content)</p>
        <Link href="/map/1" className={styles.back}>
          العودة للأطفال
        </Link>
      </main>
    );
  }
  return <SignupFlow />;
}
