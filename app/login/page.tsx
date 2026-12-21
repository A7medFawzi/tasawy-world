import type { Metadata } from 'next';
import { AuthEntry } from '@/components/Auth/AuthScreens';

export const metadata: Metadata = { title: 'الدخول · عالم تَسَاوِي', robots: { index: false } };

/** Parent sign-in (boards A-Signin…A-Forgot-Sent). Closed page unless NEXT_PUBLIC_SIGNUP_ENABLED=true. */
export default function LoginPage() {
  return <AuthEntry mode="signin" />;
}
