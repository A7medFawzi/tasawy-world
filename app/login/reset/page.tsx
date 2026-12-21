import type { Metadata } from 'next';
import { AuthEntry } from '@/components/Auth/AuthScreens';

export const metadata: Metadata = { title: 'كلمة مرور جديدة · عالم تَسَاوِي', robots: { index: false } };

/** Where the e-mailed reset link lands (boards A-Reset, A-Reset-Error). */
export default function ResetPage() {
  return <AuthEntry mode="reset" />;
}
