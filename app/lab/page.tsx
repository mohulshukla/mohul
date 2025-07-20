'use client';

export default function Lab() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-8">
        <section className="mb-12">
          <h2 className="text-4xl font-bold text-[var(--foreground)] mb-4">
            Lab
          </h2>
          <p className="text-lg text-[var(--muted)] mb-6 max-w-2xl">
            Building cool things
          </p>
        </section>

        {/* Content Section */}
        <section className="space-y-8">
          <div className="bg-[var(--card-bg)] rounded-lg p-8 border border-[var(--border)]">
            <h3 className="text-2xl font-semibold text-[var(--foreground)] mb-4">
              CoCo
            </h3>
            <p className="text-[var(--muted)] leading-relaxed">
              Welcome to my digital laboratory! Here you'll find my latest experiments, prototypes, and 
              innovative projects. This is where I push boundaries and explore new technologies.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
} 