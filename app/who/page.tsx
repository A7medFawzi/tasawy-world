import type { Metadata } from 'next';
import { ChildLogin } from '@/components/ChildLogin/ChildLogin';

export const metadata: Metadata = { title: 'الدخول · عالم تَسَاوِي', robots: { index: false } };

/** Child login on a trusted device (boards Login-1..5). With accounts closed it sends the child to guest play. */
export default function WhoPage() {
  return <ChildLogin />;
}
