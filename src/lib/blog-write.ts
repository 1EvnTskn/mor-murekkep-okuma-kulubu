import fs from "fs";
import path from "path";
import matter from "gray-matter";

export const CONTENT_DIR = path.join(process.cwd(), "content", "blog");

export interface BlogPayload {
  title: string;
  bookAuthor: string;
  excerpt: string;
  date: string;
  author: string;
  bookOfMonth?: boolean;
  coverImage?: string;
  body: string;
}

export function clearOtherBooksOfMonth(exceptSlug?: string) {
  if (!fs.existsSync(CONTENT_DIR)) return;

  const files = fs.readdirSync(CONTENT_DIR).filter((f) => f.endsWith(".mdx"));
  for (const file of files) {
    const slug = file.replace(/\.mdx$/, "");
    if (exceptSlug && slug === exceptSlug) continue;

    const filePath = path.join(CONTENT_DIR, file);
    const raw = fs.readFileSync(filePath, "utf8");
    const parsed = matter(raw);
    if (parsed.data.bookOfMonth) {
      parsed.data.bookOfMonth = false;
      fs.writeFileSync(filePath, matter.stringify(parsed.content, parsed.data));
    }
  }
}

export function writeBlogFile(slug: string, data: BlogPayload) {
  const frontmatter: Record<string, unknown> = {
    title: data.title.trim(),
    bookAuthor: data.bookAuthor.trim(),
    excerpt: data.excerpt?.trim() || "",
    date: data.date || new Date().toISOString().slice(0, 10),
    author: data.author?.trim() || "Kulüp Üyesi",
    bookOfMonth: data.bookOfMonth ?? false,
  };

  if (data.coverImage?.trim()) {
    frontmatter.coverImage = data.coverImage.trim();
  }

  const fileContent = matter.stringify(data.body.trim(), frontmatter);
  const filePath = path.join(CONTENT_DIR, `${slug}.mdx`);
  fs.writeFileSync(filePath, fileContent, "utf8");
  return filePath;
}
