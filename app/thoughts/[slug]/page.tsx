import Link from 'next/link';

export default function ThoughtPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 lg:px-5 pt-16 pb-24">
      <p className="text-[17px] leading-relaxed mb-5">
        more soon
      </p>
      <Link href="/thoughts" className="link text-sm">
        ← back to thoughts
      </Link>
    </div>
  );
}
