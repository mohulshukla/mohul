'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import NebulaAnimation from './NebulaAnimation';

export default function Navbar() {
  const [isDark, setIsDark] = useState(true);
  const [nebulaActive, setNebulaActive] = useState(true);
  const [collapsed, setCollapsed] = useState(false);
  const lastScrollY = useRef(0);
  const pathname = usePathname();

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
      if (currentY > lastScrollY.current && currentY > 40) {
        setCollapsed(true);
      } else {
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
      <header className="bg-transparent sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-0 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-3" style={{ marginLeft: '-8rem' }}>
              <h1 className="text-xl font-bold text-[var(--foreground)]">Mohul Shukla | </h1>
            </div>
            {/* Collapsible nav/toggles */}
            <div
              id="navbar-tabs"
              className={`flex items-center space-x-6 transition-all duration-500 ${collapsed ? 'opacity-0 -translate-y-8 pointer-events-none' : 'opacity-100 translate-y-0'}`}
              style={{ willChange: 'opacity, transform' }}
            >
              {/* Navigation and Theme Toggle */}
              <nav className="hidden md:flex items-center space-x-8">
                <Link 
                  href="/" 
                  className={`relative text-[var(--muted)] hover:text-[var(--foreground)] transition-colors duration-200 ${
                    isActive('/') ? 'text-[var(--foreground)]' : ''
                  }`}
                >
                  About
                  {isActive('/') && (
                    <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[var(--accent)] rounded-full transition-all duration-200"></div>
                  )}
                </Link>
                <Link 
                  href="/thoughts" 
                  className={`relative text-[var(--muted)] hover:text-[var(--foreground)] transition-colors duration-200 ${
                    isActive('/thoughts') ? 'text-[var(--foreground)]' : ''
                  }`}
                >
                  Thoughts
                  {isActive('/thoughts') && (
                    <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[var(--accent)] rounded-full transition-all duration-200"></div>
                  )}
                </Link>
                <Link 
                  href="/lab" 
                  className={`relative text-[var(--muted)] hover:text-[var(--foreground)] transition-colors duration-200 ${
                    isActive('/lab') ? 'text-[var(--foreground)]' : ''
                  }`}
                >
                  Lab
                  {isActive('/lab') && (
                    <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[var(--accent)] rounded-full transition-all duration-200"></div>
                  )}
                </Link>
              </nav>
              {/* Nebula Toggle Button */}
              <button
                onClick={toggleNebula}
                aria-label={nebulaActive ? 'Hide Nebula' : 'Show Nebula'}
                className="p-2 rounded-lg hover:bg-[var(--card-bg)] transition-colors duration-200 flex items-center justify-center"
                style={{ marginRight: '0.25rem' }}
              >
                {/* Symmetric Star SVG */}
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill={nebulaActive ? '#ffd700' : '#a0a0a0'}
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
                </svg>
              </button>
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