import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { Post, PostMeta } from "./types";

const CONTENT_DIR = path.join(process.cwd(), "content", "blog");

export function getPostSlugs(): string[] {
  if (!fs.existsSync(CONTENT_DIR)) return [];
  return fs
    .readdirSync(CONTENT_DIR)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""));
}

export function getPostBySlug(slug: string): Post | null {
  const filePath = path.join(CONTENT_DIR, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);

  return {
    slug,
    title: data.title as string,
    excerpt: data.excerpt as string,
    date: data.date as string,
    author: data.author as string,
    coverImage: data.coverImage as string | undefined,
    bookAuthor: data.bookAuthor as string | undefined,
    featured: data.featured as boolean | undefined,
    bookOfMonth: data.bookOfMonth as boolean | undefined,
    draft: data.draft as boolean | undefined,
    content,
  };
}

function isPublished(post: Post): boolean {
  return post.draft !== true;
}

export function getAllPosts(): PostMeta[] {
  return getPostSlugs()
    .map((slug) => getPostBySlug(slug))
    .filter((post): post is Post => post !== null)
    .filter(isPublished)
    .map(({ content: _content, ...meta }) => meta)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getBookOfMonth(): Post | null {
  const posts = getPostSlugs()
    .map((slug) => getPostBySlug(slug))
    .filter((post): post is Post => post !== null)
    .filter(isPublished);

  return posts.find((p) => p.bookOfMonth) ?? posts[0] ?? null;
}

export function getAllPostsForPanel(): PostMeta[] {
  return getPostSlugs()
    .map((slug) => getPostBySlug(slug))
    .filter((post): post is Post => post !== null)
    .map(({ content: _content, ...meta }) => meta)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getRecentPosts(limit = 3): PostMeta[] {
  return getAllPosts()
    .filter((p) => !p.bookOfMonth)
    .slice(0, limit);
}
