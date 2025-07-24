import fs from 'fs/promises';
import path from 'path';
import matter from 'gray-matter';
import Link from 'next/link';

export default async function Thoughts() {
  const thoughtsDir = path.join(process.cwd(), 'content/thoughts');
  const files = await fs.readdir(thoughtsDir);
  const articles = await Promise.all(
    files.filter(f => f.endsWith('.md')).map(async (file) => {
      const filePath = path.join(thoughtsDir, file);
      const content = await fs.readFile(filePath, 'utf8');
      const { data } = matter(content);
      return {
        slug: file.replace(/\.md$/, ''),
        title: data.title || file,
        description: data.description || '',
        date: data.date || '',
      };
    })
  );
  articles.sort((a, b) => (a.date < b.date ? 1 : -1));

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <main className="max-w-4xl mx-auto px-6 py-8">
        <section className="mb-12">
          <h2 className="text-4xl font-bold text-[var(--foreground)] mb-4">
            Thoughts
          </h2>
          <p className="text-lg text-[var(--muted)] mb-6 max-w-2xl">
            Some things I've been thinking about lately
          </p>
        </section>
        <section className="space-y-8">
          {articles.map(article => (
            <Link key={article.slug} href={`/thoughts/${article.slug}`} className="block bg-[var(--card-bg)] rounded-lg p-8 border border-[var(--border)] hover:shadow-lg transition">
              <h3 className="text-2xl font-semibold text-[var(--foreground)] mb-2">{article.title}</h3>
              <p className="text-[var(--muted)] mb-1">{article.description}</p>
              <span className="text-xs text-[var(--muted)]">{article.date}</span>
            </Link>
          ))}
        </section>
      </main>
    </div>
  );
} 