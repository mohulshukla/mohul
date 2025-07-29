import fs from 'fs/promises';
import path from 'path';
import matter from 'gray-matter';
import { notFound } from 'next/navigation';
import { remark } from 'remark';
import remarkRehype from 'remark-rehype';
import rehypeHighlight from 'rehype-highlight';
import rehypeStringify from 'rehype-stringify';

export default async function ThoughtArticle({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const filePath = path.join(process.cwd(), 'content/thoughts', `${slug}.md`);
  let fileContent;
  try {
    fileContent = await fs.readFile(filePath, 'utf8');
  } catch {
    notFound();
  }
  const { data, content } = matter(fileContent);
  
  const processedContent = await remark()
    .use(remarkRehype)
    .use(rehypeHighlight)
    .use(rehypeStringify)
    .process(content);
    
  const htmlContent = processedContent.toString();

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <main className="max-w-3xl mx-auto px-6 py-12">
        <article className="prose prose-invert prose-lg w-full">
          <h1>{data.title}</h1>
          {data.date && <p className="text-sm text-[var(--muted)] mb-6">{data.date}</p>}
          <div dangerouslySetInnerHTML={{ __html: htmlContent }} />
        </article>
      </main>
    </div>
  );
}
// Yes