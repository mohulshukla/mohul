import Link from 'next/link';

export default function ThoughtPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 lg:px-5 pt-16 pb-24 rise">
      <p className="font-mono text-[12px] uppercase tracking-[0.2em] text-[var(--muted)] mb-6">
        Revamping — more soon
      </p>
      <Link href="/thoughts" className="link text-sm">
        ← back to thoughts
      </Link>
    </div>
  );
}
