'use client';

import { useEffect, useState, type ReactNode } from 'react';

/**
 * Renders `fallback` on the server and on the first client render, then swaps to
 * `children` after mount. Used to isolate content that browser extensions rewrite
 * (e.g. alphaXiv badging arXiv links): the real element is created entirely on the
 * client, so the extension's DOM edits can never cause a hydration mismatch.
 */
export default function ClientOnly({
  children,
  fallback = null,
}: {
  children: ReactNode;
  fallback?: ReactNode;
}) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return <>{mounted ? children : fallback}</>;
}
