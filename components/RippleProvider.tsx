'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';

export type RippleTheme = {
  /** Color that floods the page background. */
  background: string;
  /** Primary text color once the flood lands. */
  foreground: string;
  /** Muted/secondary text color. */
  muted: string;
  /** Accent (links, etc.) color. */
  accent: string;
};

type RippleContextValue = {
  activate: (theme: RippleTheme, x: number, y: number) => void;
  deactivate: () => void;
};

const RippleContext = createContext<RippleContextValue | null>(null);

export function useRipple(): RippleContextValue {
  const ctx = useContext(RippleContext);
  if (!ctx) {
    throw new Error('useRipple must be used within a <RippleProvider>');
  }
  return ctx;
}

/** Distance from (x, y) to the farthest viewport corner. */
function radiusToFarthestCorner(x: number, y: number): number {
  const dx = Math.max(x, window.innerWidth - x);
  const dy = Math.max(y, window.innerHeight - y);
  return Math.hypot(dx, dy);
}

export default function RippleProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  // `textTheme` drives the (instant) text recolor; `floodColor` drives the
  // overlay and outlives the text theme so the circle can finish collapsing.
  const [textTheme, setTextTheme] = useState<RippleTheme | null>(null);
  const [floodColor, setFloodColor] = useState<string | null>(null);
  const [origin, setOrigin] = useState({ x: 0, y: 0 });
  const [radius, setRadius] = useState(0);

  const rafRef = useRef<number | null>(null);
  const clearTimerRef = useRef<number | null>(null);

  const cancelPending = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (clearTimerRef.current !== null) {
      clearTimeout(clearTimerRef.current);
      clearTimerRef.current = null;
    }
  }, []);

  const activate = useCallback(
    (nextTheme: RippleTheme, x: number, y: number) => {
      cancelPending();
      // Text recolors instantly; flood starts collapsed at the new origin…
      setTextTheme(nextTheme);
      setFloodColor(nextTheme.background);
      setOrigin({ x, y });
      setRadius(0);
      // …then expand on the next frame so the transition animates the radius.
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = requestAnimationFrame(() => {
          setRadius(radiusToFarthestCorner(x, y) * 1.05);
        });
      });
    },
    [cancelPending],
  );

  const deactivate = useCallback(() => {
    cancelPending();
    // Text snaps back to default immediately…
    setTextTheme(null);
    // …while the flood collapses back into the point it came from…
    setRadius(0);
    // …and the flood color is only dropped once the collapse has finished.
    clearTimerRef.current = window.setTimeout(() => setFloodColor(null), 650);
  }, [cancelPending]);

  useEffect(() => cancelPending, [cancelPending]);

  const themedVars = textTheme
    ? ({
        '--foreground': textTheme.foreground,
        '--muted': textTheme.muted,
        '--accent': textTheme.accent,
      } as React.CSSProperties)
    : undefined;

  return (
    <RippleContext.Provider value={{ activate, deactivate }}>
      <div className={textTheme ? 'ripple-active' : undefined} style={themedVars}>
        <div
          aria-hidden
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 0,
            pointerEvents: 'none',
            backgroundColor: floodColor ?? 'transparent',
            clipPath: `circle(${radius}px at ${origin.x}px ${origin.y}px)`,
            transition: 'clip-path 0.65s cubic-bezier(0.22, 1, 0.36, 1)',
            willChange: 'clip-path',
          }}
        />
        {children}
      </div>
    </RippleContext.Provider>
  );
}
