'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { SIGNUP_ENABLED } from '@/lib/features';
import { getDeviceId } from '@/lib/supabase';

/**
 * The home page's start button: on a family device it opens «مَن سيتعلّم اليوم؟», otherwise (and always while
 * accounts are closed) the map as a guest. Temporary until the home page is designed with its own sign-in.
 */
export function HomeStart({ mapHref, className, children }: { mapHref: string; className?: string; children: React.ReactNode }) {
  const [href, setHref] = useState(mapHref);
  useEffect(() => { if (SIGNUP_ENABLED && getDeviceId()) setHref('/who'); }, []);
  return <Link className={className} href={href}>{children}</Link>;
}
