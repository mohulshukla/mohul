'use client';

import Link from 'next/link';
import RobinhoodRipple from '../components/RobinhoodRipple';
import BerkeleyRipple from '../components/BerkeleyRipple';

export default function Home() {
  return (
    <div className="relative z-10 min-h-screen">
      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-8">
        {/* Welcome Section */}
        <section className="mb-12">
          <h2 className="text-4xl font-bold text-[var(--foreground)] mb-4">
            Mohul Shukla
          </h2>
          <p className="text-lg text-[var(--muted)] mb-6 max-w-2xl">
            building and learning @ Berkeley EECS
          </p>
          
          {/* Social Links */}
          <div className="flex items-center space-x-4">
            <a 
              href="https://www.linkedin.com/in/mohul-shukla/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
              aria-label="LinkedIn"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
            <a 
              href="https://github.com/mohulshukla" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
              aria-label="GitHub"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
            </a>
            <a 
              href="https://x.com/mohul_shukla" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
              aria-label="X (Twitter)"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
            {/* <a 
              href="https://www.instagram.com/mohul_15/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
              aria-label="Instagram"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a> */}
          </div>
        </section>

        {/* About Section */}
        <section className="mb-16">
          <p className="text-lg text-[var(--foreground)] leading-relaxed mb-6 opacity-90">
            I like to make things and solve hard problems.
            I'm currenty working at <RobinhoodRipple /> as a software engineer intern,
            integrating AI to automate finance & strategy workflows.
            On the side, I'm working on building world models and proactive AI at <a href="https://www.callaunchpad.org/" target="_blank" rel="noopener noreferrer" className="text-[var(--foreground)] hover:text-[var(--accent)] transition-colors font-medium underline">Launchpad</a>.
          </p>
          {/* new line here — start a fresh paragraph before "Previously" */}
          <p className="text-lg text-[var(--foreground)] leading-relaxed mb-6 opacity-90">
            Previously, I built a marketplace called <BerkeleyRipple /> for students to sell extra meal swipes at a discounted rate (shut down in 15 days).
          </p>
        </section>

        {/* Active Work Section */}
        <section className="mb-16">
          <h3 className="text-2xl font-bold text-[var(--foreground)] mb-6">
            CURRENT
          </h3>
          <div className="space-y-6">
            <div>
              <h4 className="text-lg font-semibold text-[var(--foreground)] mb-3">
               UBerk Eats <span className="font-normal text-[var(--muted)]">| Co-founder</span>
              </h4>
              <ul className="space-y-3 text-[var(--foreground)] opacity-90">
                <li>Making meal plans more efficient at <a href="https://uberk-eats.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-[var(--foreground)] hover:text-[var(--accent)] transition-colors font-medium underline">UBerk Eats</a></li>
                <li>5M+ views, $2000 payed out, $4000 saved, 20% day over day growth</li>
                <li>Shut down after 15 days of operation by Berkeley Dining</li>
                <li>
                  Featured by{" "}
                  <a
                    href="https://www.dailycal.org/news/campus/student-run-meal-swipe-business-shuts-down-after-uc-berkeley-dining-response/article_985402b2-4f70-4341-b4ca-6a3255d5deb5.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--foreground)] hover:text-[var(--accent)] transition-colors font-medium underline"
                  >
                    Daily Cal
                  </a>{" "}
                  and{" "}
                  <a
                    href="https://www.ktvu.com/video/fmc-li9sq5x0eugfwp1z"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--foreground)] hover:text-[var(--accent)] transition-colors font-medium underline"
                  >
                    Fox News
                  </a>
                </li>
                <li>Partnered with Uber Eats and gave berkeley students $100k+ in uber eats credits</li>
              </ul>
            </div>
            <div>
              {/* <h4 className="text-lg font-semibold text-[var(--foreground)] mb-3">
                Dolor Sit <span className="font-normal text-[var(--muted)]">| Member of Technical Staff</span>
              </h4> */}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section className="mb-16">
          <h3 className="text-2xl font-bold text-[var(--foreground)] mb-6">
            PROJECTS
          </h3>
          <div className="space-y-4 text-[var(--foreground)] opacity-90">
            <div>
              <span className="font-semibold"><a href="https://www.youtube.com/watch?v=_LEueqT13xs" target="_blank" rel="noopener noreferrer" className="text-[var(--foreground)] hover:text-[var(--accent)] transition-colors font-medium underline">CoCo:</a></span> Gesture-controlled whiteboard w/ AI enhancements. Won hack princeton and selected by google deepmind (top 3 of 10,000+ Gemini-based projects in 2025) to demo to hackers at MLH AI roadshow nyc
            </div>
            <div>
              <span className="font-semibold">Hail Mary:</span> Training models to predict NBA statlines and betting with them
            </div>
            <div>
              <span className="font-semibold">Grove:</span> Built the Tiktok recommendation algorithm with custom control features to curate brainrot
            </div>
            <div>
              <span className="font-semibold">Many more:</span> <a href="https://github.com/mohulshukla" target="_blank" rel="noopener noreferrer" className="text-[var(--foreground)] hover:text-[var(--accent)] transition-colors font-medium underline">Github</a>
            </div>
          </div>
        </section>

        {/* Past Work Section */}
        <section className="mb-16">
          <h3 className="text-2xl font-bold text-[var(--foreground)] mb-6">
            PAST WORK
          </h3>
          <div className="space-y-6">
            <div>
              <h4 className="text-lg font-semibold text-[var(--foreground)] mb-3">
               BAIR <span className="font-normal text-[var(--muted)]">| Machine Learning Researcher</span>
              </h4>
              <ul className="space-y-3 text-[var(--foreground)] opacity-90">
                <li>Multimodal AI: https://arxiv.org/abs/2510.07355</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-[var(--foreground)] mb-3">
               OpSync Health <span className="font-normal text-[var(--muted)]">| Software Engineer Intern</span>
              </h4>
              <ul className="space-y-3 text-[var(--foreground)] opacity-90">
                <li>CRM voice agents, data ingestion, synchronization pipelines</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-[var(--foreground)] mb-3">
               Power My Analytics <span className="font-normal text-[var(--muted)]">| Software Engineer</span>
              </h4>
              <ul className="space-y-3 text-[var(--foreground)] opacity-90">
                <li>Automated test driven connector development and RAG</li>
              </ul>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}