import Link from 'next/link';

export default function ThoughtPage() {
  return (
    <div className="min-h-screen bg-[var(--background)] flex flex-col items-center justify-center gap-6">
      <p className="text-xl text-[var(--muted)]">revamping, more soon</p>
      <Link
        href="/thoughts"
        className="text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
      >
        ← back
      </Link>
    </div>
  );
}
