'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  { href: '/', label: 'Home' },
  { href: '/thoughts', label: 'Thoughts' },
];

export default function Navbar() {
  const pathname = usePathname();

  const isActive = (path: string) =>
    path === '/' ? pathname === '/' : pathname.startsWith(path);

  return (
    <header>
      <div className="max-w-4xl lg:max-w-[58rem] mx-auto px-6 lg:px-5 pt-8 pb-4 flex items-center justify-end">
        <nav className="flex items-center gap-6">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`font-mono text-[11px] uppercase tracking-[0.2em] transition-colors ${
                isActive(href)
                  ? 'text-[var(--accent)]'
                  : 'text-[var(--muted)] hover:text-[var(--foreground)]'
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
