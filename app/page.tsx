import MosaicPortrait from "../mosaic-engine/MosaicPortrait";
import ClientOnly from "../components/ClientOnly";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="font-mono text-[11px] uppercase tracking-[0.25em] text-[var(--muted)] mb-6">
      {children}
    </h3>
  );
}

function ExternalLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="link">
      {children}
    </a>
  );
}

const socials = [
  {
    label: 'GitHub',
    handle: 'mohulshukla',
    href: 'https://github.com/mohulshukla',
    icon: 'M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z',
  },
  {
    label: 'X',
    handle: 'mohul_shukla',
    href: 'https://x.com/mohul_shukla',
    icon: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z',
  },
  {
    label: 'LinkedIn',
    handle: 'mohul-shukla',
    href: 'https://www.linkedin.com/in/mohul-shukla/',
    icon: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  },
  {
    label: 'Instagram',
    handle: 'mohul_shukla',
    href: 'https://www.instagram.com/mohul_shukla/',
    icon: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z',
  },
];

const uberkStats = [
  '15 days',
  '5M+ views',
  '$2,000 paid out',
  '$4,000 saved',
  '+20% daily growth',
];

const projects = [
  {
    name: 'Knicks Mosaic',
    description:
      'A mosaic engine that rebuilds any photo out of thousands of images — the portrait up top is me, made of Knicks moments. Hover or zoom in to explore the frames.',
  },
  {
    name: 'CoCo',
    href: 'https://www.youtube.com/watch?v=_LEueqT13xs',
    description:
      'Gesture-controlled whiteboard with AI enhancements. Won HackPrinceton and selected by Google DeepMind — top 3 of 10,000+ Gemini-based projects in 2025 — to demo at the MLH AI roadshow in NYC.',
  },
  {
    name: 'Hail Mary',
    description: 'Training models to predict NBA statlines and betting with them.',
  },
  {
    name: 'Grove',
    description:
      'Built the TikTok recommendation algorithm with custom control features to curate brainrot.',
  },
];

const pastWork = [
  {
    org: 'BAIR',
    role: 'Machine Learning Researcher',
    description: (
      <>
        Multimodal AI research —{' '}
        {/* Rendered client-only so the alphaXiv extension's badge injection can't
            trigger a hydration mismatch. */}
        <ClientOnly
          fallback={
            <a
              href="https://arxiv.org/abs/2510.07355"
              target="_blank"
              rel="noopener noreferrer"
              className="link"
            >
              arXiv:2510.07355
            </a>
          }
        >
          <ExternalLink href="https://arxiv.org/abs/2510.07355">
            arXiv:2510.07355
          </ExternalLink>
        </ClientOnly>
      </>
    ),
  },
  {
    org: 'OpSync Health',
    role: 'Software Engineer Intern',
    description: 'CRM voice agents, data ingestion, synchronization pipelines.',
  },
  {
    org: 'Power My Analytics',
    role: 'Software Engineer',
    description: 'Automated test-driven connector development and RAG.',
  },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      <main className="max-w-4xl mx-auto px-6 pt-6 pb-24">
        {/* Hero. Mobile stacks name → mosaic → icons (centered) with the about
            copy left-aligned; desktop is text-left / mosaic-right. See `.hero`. */}
        <section className="hero mb-16 rise rise-1">
          <div className="hero-head">
            <h1 className="font-display text-5xl font-medium tracking-tight text-[var(--foreground)] mb-3">
              Mohul Shukla
            </h1>
            <p className="text-lg text-[var(--muted)]">junior @ Berkeley EECS</p>
          </div>

          {/* Portrait rebuilt from ~1,000 New York Knicks frames. Hover reveals a
              source frame; click/tap opens the fullscreen zoom viewer. */}
          <div className="hero-mosaic w-56 sm:w-60 lg:w-80">
            <MosaicPortrait className="rounded-lg shadow-md" />
            <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.15em] text-[var(--muted)]">
              Me, made up of{" "}
              <span className="text-[var(--gold)]">1,000+ Knicks moments</span>
            </p>
          </div>

          <div className="hero-social">
            <div className="flex items-center justify-center gap-5 sm:justify-start">
              {socials.map(({ label, handle, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="social group flex items-center text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
                >
                  <svg
                    className="w-5 h-5 shrink-0"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden
                  >
                    <path d={icon} />
                  </svg>
                  <span className="social-handle font-mono text-[13px]">
                    <span>{handle}</span>
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div className="hero-about">
            <p className="text-[17px] leading-relaxed mb-5">
              I like to make things and solve hard problems. I&apos;m currently
              working on accelerating proactive AI workflows for finance at Robinhood. Previously, I built a{' '}
              <ExternalLink href="https://www.instagram.com/reel/DT3lD5mkx_6/">
                meal-swipe selling app shut down by Berkeley
              </ExternalLink>
              , tinkered with{' '}
              <ExternalLink href="https://www.youtube.com/@mohulshukla">
                smart glasses to make them proactive
              </ExternalLink>{' '}
              and{' '}
              <ExternalLink href="https://x.com/mohul_shukla/status/2037226258459656246">
                control any app hands free
              </ExternalLink>
              .
            </p>
            <p className="text-[17px] leading-relaxed">
              I&apos;m very interested in AI interfaces that amplify human
              creativity and function. Would love to chat about anything personal
              intelligence, tech x art, or consumer.
            </p>
          </div>
        </section>

        {/* UBerk Eats */}
        <section className="mb-20 rise rise-3">
          <Eyebrow>UBerk Eats — Co-founder</Eyebrow>
          <p className="leading-relaxed mb-5">
            A marketplace for Berkeley students to sell extra meal swipes at a
            discount. Partnered with Uber Eats to give students $100K+ in
            credits before Berkeley Dining shut it down after 15 days of
            operation.
          </p>
          <p className="font-mono text-[13px] tabular-nums text-[var(--foreground)] mb-5">
            {uberkStats.map((stat, i) => (
              <span key={stat}>
                {i > 0 && (
                  <span className="text-[var(--gold)] mx-2.5">·</span>
                )}
                {stat}
              </span>
            ))}
          </p>
          <p className="text-sm text-[var(--muted)]">
            Featured by{' '}
            <ExternalLink href="https://www.dailycal.org/news/campus/student-run-meal-swipe-business-shuts-down-after-uc-berkeley-dining-response/article_985402b2-4f70-4341-b4ca-6a3255d5deb5.html">
              Daily Cal
            </ExternalLink>{' '}
            and{' '}
            <ExternalLink href="https://www.ktvu.com/video/fmc-li9sq5x0eugfwp1z">
              Fox News
            </ExternalLink>{' '}
            —{' '}
            <ExternalLink href="https://www.instagram.com/p/DT3lD5mkx_6/">
              the announcement
            </ExternalLink>
          </p>
        </section>

        {/* Projects */}
        <section className="mb-20 rise rise-4">
          <Eyebrow>Projects</Eyebrow>
          <div className="space-y-6">
            {projects.map(({ name, href, description }) => (
              <div key={name}>
                <h4 className="font-medium mb-1">
                  {href ? (
                    <ExternalLink href={href}>{name}</ExternalLink>
                  ) : (
                    name
                  )}
                </h4>
                <p
                  className="text-[15px] text-[var(--muted)] leading-relaxed"
                  suppressHydrationWarning
                >
                  {description}
                </p>
              </div>
            ))}
            <p className="text-[15px] text-[var(--muted)]">
              Many more on{' '}
              <ExternalLink href="https://github.com/mohulshukla">
                GitHub
              </ExternalLink>
              .
            </p>
          </div>
        </section>

        {/* Past Work */}
        <section className="mb-20 rise rise-5">
          <Eyebrow>Past Work</Eyebrow>
          <div className="space-y-6">
            {pastWork.map(({ org, role, description }) => (
              <div key={org}>
                <h4 className="font-medium mb-1">
                  {org}{' '}
                  <span className="font-normal text-[var(--muted)]">
                    — {role}
                  </span>
                </h4>
                <p
                  className="text-[15px] text-[var(--muted)] leading-relaxed"
                  suppressHydrationWarning
                >
                  {description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="pt-8 border-t border-[var(--border)]">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--muted)]">
            Mohul Shukla · Berkeley, CA
          </p>
        </footer>
      </main>
    </div>
  );
}
