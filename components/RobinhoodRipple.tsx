'use client';

import { useRippleTrigger, type RippleTheme } from './RippleProvider';

// Robinhood's neon chartreuse; text flips to black on top of it.
const ROBINHOOD: RippleTheme = {
  background: '#CCFF00',
  foreground: '#000000',
  muted: '#000000',
  accent: '#000000',
};

export default function RobinhoodRipple() {
  const trigger = useRippleTrigger(ROBINHOOD);

  return (
    <a
      href="https://robinhood.com"
      target="_blank"
      rel="noopener noreferrer"
      {...trigger}
      className="font-medium underline text-[var(--foreground)] transition-colors"
    >
      Robinhood
    </a>
  );
}
