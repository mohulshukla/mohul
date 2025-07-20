'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Lab() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    // Apply theme to document
    document.documentElement.style.setProperty('--background', isDark ? '#1a1a1a' : '#ffffff');
    document.documentElement.style.setProperty('--foreground', isDark ? '#ffffff' : '#171717');
    document.documentElement.style.setProperty('--card-bg', isDark ? '#2a2a2a' : '#f8f9fa');
    document.documentElement.style.setProperty('--border', isDark ? '#404040' : '#e5e7eb');
    document.documentElement.style.setProperty('--muted', isDark ? '#a0a0a0' : '#6b7280');
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  return (
    <div className="min-h-screen bg-[var(--background)]">
      {/* Header */}
      <header className="border-b border-[var(--border)] bg-[var(--background)] sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="text-2xl">⭐</div>
              <h1 className="text-xl font-bold text-[var(--foreground)]">Mohul's Portfolio</h1>
              <div className="w-px h-6 bg-[var(--border)]"></div>
            </div>
            
            {/* Navigation and Theme Toggle */}
            <div className="flex items-center space-x-6">
              <nav className="hidden md:flex items-center space-x-8">
                <Link href="/" className="text-[var(--muted)] hover:text-[var(--foreground)] transition-colors">About</Link>
                <Link href="/thoughts" className="text-[var(--muted)] hover:text-[var(--foreground)] transition-colors">Thoughts</Link>
                <Link href="/lab" className="text-[var(--foreground)] border-b-2 border-[var(--accent)] pb-1">Lab</Link>
              </nav>
              
              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg hover:bg-[var(--card-bg)] transition-colors"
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

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-8">
        <section className="mb-12">
          <h2 className="text-4xl font-bold text-[var(--foreground)] mb-4">
            🧪 Lab
          </h2>
          <p className="text-lg text-[var(--muted)] mb-6 max-w-2xl">
            This is my experimental space where I test new ideas, build prototypes, and explore innovative concepts.
          </p>
        </section>

        {/* Content Section */}
        <section className="space-y-8">
          <div className="bg-[var(--card-bg)] rounded-lg p-8 border border-[var(--border)]">
            <h3 className="text-2xl font-semibold text-[var(--foreground)] mb-4">
              Experiments in Progress
            </h3>
            <p className="text-[var(--muted)] leading-relaxed">
              Welcome to my digital laboratory! Here you'll find my latest experiments, prototypes, and 
              innovative projects. This is where I push boundaries and explore new technologies.
            </p>
          </div>

          <div className="bg-[var(--card-bg)] rounded-lg p-8 border border-[var(--border)]">
            <h3 className="text-2xl font-semibold text-[var(--foreground)] mb-4">
              Recent Experiments
            </h3>
            <p className="text-[var(--muted)] leading-relaxed">
              Check back soon for updates on my latest experiments and discoveries!
            </p>
          </div>
        </section>
      </main>
    </div>
  );
} 