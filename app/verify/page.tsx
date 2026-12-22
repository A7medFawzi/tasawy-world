import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { VerifyView } from '@/components/Verify/Verify';
import { CERTIFICATE_ID } from '@/lib/verify';

export const metadata: Metadata = { title: 'التحقّق من الشهادة · عالم تَسَاوِي', robots: { index: false } };

/** Type a certificate number by hand. */
export default async function VerifyFormPage({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  const typed = (await searchParams).id?.trim().toUpperCase();
  if (typed && CERTIFICATE_ID.test(typed)) redirect(`/verify/${typed}`);
  return <VerifyView result={typed ? { status: 'notfound' } : null} typed={typed} />;
}
