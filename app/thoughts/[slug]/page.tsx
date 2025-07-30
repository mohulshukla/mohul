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
        <article className="max-w-none">
          <h1 className="text-3xl font-bold text-white mb-2">{data.title}</h1>
          {data.date && <p className="text-sm text-gray-500 mb-8">{data.date}</p>}
          <div 
            className="prose-content text-gray-300 leading-relaxed [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-white [&_h2]:mt-8 [&_h2]:mb-4 [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:text-white [&_h3]:mt-6 [&_h3]:mb-3 [&_p]:mb-4 [&_p]:leading-relaxed [&_strong]:text-white [&_em]:text-gray-200 [&_blockquote]:border-l-4 [&_blockquote]:border-gray-600 [&_blockquote]:pl-4 [&_blockquote]:py-2 [&_blockquote]:text-gray-400 [&_blockquote]:my-4"
            dangerouslySetInnerHTML={{ __html: htmlContent }} 
          />
        </article>
      </main>
    </div>
  );
}
// Yes