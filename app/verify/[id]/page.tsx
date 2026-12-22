import type { Metadata } from 'next';
import { VerifyView } from '@/components/Verify/Verify';
import { verifyCertificate } from '@/lib/verify';

export const metadata: Metadata = { title: 'التحقّق من الشهادة · عالم تَسَاوِي', robots: { index: false } };
export const dynamic = 'force-dynamic';

/** Where the QR code on a certificate leads. */
export default async function VerifyPage({ params }: { params: Promise<{ id: string }> }) {
  const id = decodeURIComponent((await params).id);
  return <VerifyView result={await verifyCertificate(id)} typed={id} />;
}
