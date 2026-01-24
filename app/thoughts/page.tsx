import Link from 'next/link';
import { getSortedThoughtsData } from '@/lib/thoughts';

export default function Thoughts() {
  const thoughts = getSortedThoughtsData();

  // Format date nicely
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <main className="max-w-4xl mx-auto px-6 py-16">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-[var(--foreground)] mb-4">
            Thoughts
          </h1>
          <p className="text-lg text-[var(--muted)]">
            longer writings mixed with shorter rambles
          </p>
        </div>

        {/* Articles List */}
        <div className="space-y-12">
          {thoughts.length === 0 ? (
            <p className="text-[var(--muted)]">No thoughts yet. Check back soon!</p>
          ) : (
            thoughts.map((thought) => (
              <article key={thought.slug} className="group">
                <Link href={`/thoughts/${thought.slug}`}>
                  <h2 className="text-2xl font-bold text-[var(--foreground)] mb-2 group-hover:text-[var(--accent)] transition-colors">
                    {thought.title}
                  </h2>
                </Link>
                
                <div className="text-sm text-[var(--muted)] mb-3">
                  {formatDate(thought.date)}
                </div>
                
                <p className="text-[var(--foreground)] opacity-90 leading-relaxed">
                  {thought.description}
                </p>
              </article>
            ))
          )}
        </div>
      </main>
    </div>
  );
} 