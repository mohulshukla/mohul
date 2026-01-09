import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import html from 'remark-html';

const thoughtsDirectory = path.join(process.cwd(), 'content/thoughts');

export interface ThoughtMetadata {
  title: string;
  date: string;
  description: string;
  slug: string;
}

export interface Thought extends ThoughtMetadata {
  content: string;
}

// Ensure the thoughts directory exists
function ensureThoughtsDirectory() {
  if (!fs.existsSync(thoughtsDirectory)) {
    fs.mkdirSync(thoughtsDirectory, { recursive: true });
  }
}

// Get all thought slugs
export function getAllThoughtSlugs(): string[] {
  ensureThoughtsDirectory();
  
  try {
    const fileNames = fs.readdirSync(thoughtsDirectory);
    return fileNames
      .filter(fileName => fileName.endsWith('.md'))
      .map(fileName => fileName.replace(/\.md$/, ''));
  } catch (error) {
    return [];
  }
}

// Get sorted thoughts metadata for listing page
export function getSortedThoughtsData(): ThoughtMetadata[] {
  ensureThoughtsDirectory();
  
  const slugs = getAllThoughtSlugs();
  const allThoughtsData = slugs.map((slug) => {
    const fullPath = path.join(thoughtsDirectory, `${slug}.md`);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data } = matter(fileContents);

    return {
      slug,
      title: data.title || 'Untitled',
      date: data.date || '',
      description: data.description || '',
    };
  });

  // Sort by date
  return allThoughtsData.sort((a, b) => {
    if (a.date < b.date) {
      return 1;
    } else {
      return -1;
    }
  });
}

// Get individual thought data with content
export async function getThoughtData(slug: string): Promise<Thought> {
  const fullPath = path.join(thoughtsDirectory, `${slug}.md`);
  const fileContents = fs.readFileSync(fullPath, 'utf8');

  const { data, content } = matter(fileContents);

  // Convert markdown to HTML
  const processedContent = await remark()
    .use(html, { sanitize: false })
    .process(content);
  const contentHtml = processedContent.toString();

  return {
    slug,
    title: data.title || 'Untitled',
    date: data.date || '',
    description: data.description || '',
    content: contentHtml,
  };
}

// Calculate estimated reading time (words per minute: 200)
export function calculateReadingTime(content: string): number {
  const wordsPerMinute = 200;
  const wordCount = content.split(/\s+/).length;
  return Math.ceil(wordCount / wordsPerMinute);
}
