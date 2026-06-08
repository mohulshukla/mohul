'use client';

import { useRipple, type RippleTheme } from './RippleProvider';

// Berkeley Blue background with California Gold text.
const BERKELEY: RippleTheme = {
  background: '#003262',
  foreground: '#FDB515',
  muted: '#FDB515',
  accent: '#FDB515',
};

export default function BerkeleyRipple() {
  const { activate, deactivate } = useRipple();

  return (
    <a
      href="https://www.instagram.com/p/DT3lD5mkx_6/"
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={(e) => activate(BERKELEY, e.clientX, e.clientY)}
      onMouseLeave={deactivate}
      className="font-medium underline text-[var(--foreground)] transition-colors"
    >
      UBerk Eats
    </a>
  );
}
