'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import NebulaAnimation from './NebulaAnimation';

type NavbarProps = {
  backgroundColor?: string;
};

export default function Navbar({ backgroundColor }: NavbarProps) {
  const pathname = usePathname();

  // Move all hooks above any return
  const [isDark, setIsDark] = useState(true);
  const [nebulaActive, setNebulaActive] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [isAtTop, setIsAtTop] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    // Apply theme to document
    document.documentElement.style.setProperty('--background', isDark ? '#1a1a1a' : '#ffffff');
    document.documentElement.style.setProperty('--foreground', isDark ? '#ffffff' : '#171717');
    document.documentElement.style.setProperty('--card-bg', isDark ? '#2a2a2a' : '#f8f9fa');
    document.documentElement.style.setProperty('--border', isDark ? '#404040' : '#e5e7eb');
    document.documentElement.style.setProperty('--muted', isDark ? '#a0a0a0' : '#6b7280');
    document.documentElement.style.setProperty('--accent', '#3b82f6');
  }, [isDark]);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      const isTop = currentY <= 10;

      setIsAtTop(isTop);

      // Only show navbar when at top, hide when scrolling down
      if (currentY > lastScrollY.current && currentY > 40) {
        setCollapsed(true);
      } else if (isTop) {
        setCollapsed(false);
      }

      lastScrollY.current = currentY;
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);


  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  const toggleNebula = () => {
    setNebulaActive((prev) => !prev);
  };

  const isActive = (path: string) => {
    if (path === '/' && pathname === '/') return true;
    if (path !== '/' && pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <>
      <NebulaAnimation isActive={nebulaActive} />
      <header
        className="sticky top-0 z-50"
        style={{ backgroundColor: backgroundColor || 'transparent' }}
      >
        <div className="max-w-4xl mx-auto px-0 py-4">
          <div className="flex items-center justify-between">
            {/* Logo - Always visible and clickable */}
            <div className="flex items-center space-x-3" style={{ marginLeft: '-8rem' }}>
              <Link href="/thoughts" className="hover:opacity-80 transition-opacity duration-200">
                <h1 className="text-xl font-bold text-[var(--foreground)] cursor-pointer">  </h1>
              </Link>
            </div>
            {/* Collapsible nav/toggles - Only visible when at top */}
            <div
              id="navbar-tabs"
              className={`flex items-center space-x-6 transition-all duration-500 ${collapsed || !isAtTop ? 'opacity-0 -translate-y-8 pointer-events-none' : 'opacity-100 translate-y-0'
                }`}
              style={{ willChange: 'opacity, transform' }}
            >
              {/* Navigation and Theme Toggle */}
              <nav className="hidden md:flex items-center space-x-8">
                <Link
                  href="/"
                  className={`relative text-[var(--muted)] hover:text-[var(--foreground)] transition-colors duration-200 ${isActive('/') ? 'text-[var(--foreground)]' : ''
                    }`}
                >
                  About
                  {isActive('/') && (
                    <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[var(--accent)] rounded-full transition-all duration-200"></div>
                  )}
                </Link>
                <Link
                  href="/thoughts"
                  className={`relative text-[var(--muted)] hover:text-[var(--foreground)] transition-colors duration-200 ${isActive('/thoughts') ? 'text-[var(--foreground)]' : ''
                    }`}
                >
                  Thoughts
                  {isActive('/thoughts') && (
                    <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[var(--accent)] rounded-full transition-all duration-200"></div>
                  )}
                </Link>
              </nav>
              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg hover:bg-[var(--card-bg)] transition-colors duration-200"
                aria-label="Toggle theme"
              >
                {isDark ? (
                  <svg className="w-5 h-5 text-[var(--foreground)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="5"></circle>
                    <line x1="12" y1="1" x2="12" y2="3"></line>
                    <line x1="12" y1="21" x2="12" y2="23"></line>
                    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                    <line x1="1" y1="12" x2="3" y2="12"></line>
                    <line x1="21" y1="12" x2="23" y2="12"></line>
                    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                  </svg>
                ) : (
                  <svg className="w-5 h-5 text-[var(--foreground)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>
    </>
  );
} 