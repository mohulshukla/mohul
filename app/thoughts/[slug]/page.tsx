import Link from 'next/link';
import { getThoughtData, getAllThoughtSlugs, calculateReadingTime } from '@/lib/thoughts';
import { notFound } from 'next/navigation';

interface ThoughtPageProps {
  params: Promise<{ slug: string }>;
}

// Generate static paths for all thoughts
export async function generateStaticParams() {
  const slugs = getAllThoughtSlugs();
  return slugs.map((slug) => ({
    slug: slug,
  }));
}

export default async function ThoughtPage({ params }: ThoughtPageProps) {
  const { slug } = await params;
  
  try {
    const thought = await getThoughtData(slug);
    
    // Format date
    const formatDate = (dateString: string) => {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      });
    };

    // Calculate reading time from raw content
    const readingTime = calculateReadingTime(thought.content);

    return (
      <div className="min-h-screen bg-[var(--background)]">
        <main className="max-w-3xl mx-auto px-6 py-16">
          {/* Back link */}
          <Link 
            href="/thoughts"
            className="inline-flex items-center text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors mb-8"
          >
            ← Back to all thoughts
          </Link>

          {/* Article header */}
          <header className="mb-12">
            <h1 className="text-4xl font-bold text-[var(--foreground)] mb-4">
              {thought.title}
            </h1>
            
            <div className="flex items-center gap-4 text-sm text-[var(--muted)]">
              <time dateTime={thought.date}>
                {formatDate(thought.date)}
              </time>
              <span>•</span>
              <span>{readingTime} min read</span>
            </div>

            {thought.description && (
              <p className="text-lg text-[var(--muted)] mt-4 italic">
                {thought.description}
              </p>
            )}
          </header>

          {/* Article content */}
          <article 
            className="prose prose-lg max-w-none
              prose-headings:text-[var(--foreground)]
              prose-p:text-[var(--foreground)]
              prose-p:opacity-90
              prose-a:text-[var(--foreground)]
              prose-a:underline
              hover:prose-a:text-[var(--accent)]
              prose-strong:text-[var(--foreground)]
              prose-code:text-[var(--foreground)]
              prose-code:bg-[var(--muted)]
              prose-code:bg-opacity-10
              prose-code:px-1
              prose-code:py-0.5
              prose-code:rounded
              prose-pre:bg-[var(--muted)]
              prose-pre:bg-opacity-10
              prose-ul:text-[var(--foreground)]
              prose-ol:text-[var(--foreground)]
              prose-li:text-[var(--foreground)]
              prose-li:opacity-90
              prose-blockquote:text-[var(--muted)]
              prose-blockquote:border-l-[var(--accent)]"
            dangerouslySetInnerHTML={{ __html: thought.content }}
          />

          {/* Footer
          <footer className="mt-16 pt-8 border-t border-[var(--muted)] border-opacity-20">
          </footer> */}
        </main>
      </div>
    );
  } catch (error) {
    notFound();
  }
}
