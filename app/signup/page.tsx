import type { Metadata } from 'next';
import { SIGNUP_ENABLED } from '@/lib/features';
import { SignupFlow } from '@/components/Signup/SignupFlow';
import { Closed } from '@/components/Auth/AuthScreens';

export const metadata: Metadata = { title: 'إنشاء حساب العائلة · عالم تَسَاوِي', robots: { index: false } };

/**
 * Sign-up, 4 steps (boards Signup-1..4 and M-Signup-1..4). Closed unless NEXT_PUBLIC_SIGNUP_ENABLED=true
 * (CLAUDE.md §3.11); guest mode is unaffected either way.
 */
export default function SignupPage() {
  if (!SIGNUP_ENABLED) return <Closed />;
  return <SignupFlow />;
}
