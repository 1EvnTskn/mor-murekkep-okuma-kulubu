import fs from "fs";
import path from "path";
import { getAllPosts } from "./mdx";
import type { Author, PostMeta } from "./types";

const AUTHORS_FILE = path.join(process.cwd(), "content", "authors", "authors.json");

function normalizeName(name: string): string {
  return name.trim().toLocaleLowerCase("tr-TR");
}

export function getAuthors(): Author[] {
  if (!fs.existsSync(AUTHORS_FILE)) return [];

  const raw = fs.readFileSync(AUTHORS_FILE, "utf8");
  const data = JSON.parse(raw) as { authors: Author[] };

  return [...data.authors].sort((a, b) => a.name.localeCompare(b.name, "tr-TR"));
}

export function getAuthorBySlug(slug: string): Author | null {
  return getAuthors().find((author) => author.slug === slug) ?? null;
}

export function findAuthorByBookAuthor(bookAuthor: string): Author | null {
  const target = normalizeName(bookAuthor);
  return getAuthors().find((author) => normalizeName(author.name) === target) ?? null;
}

export function getClubReviewsForAuthor(author: Author): PostMeta[] {
  const target = normalizeName(author.name);

  return getAllPosts().filter(
    (post) => post.bookAuthor && normalizeName(post.bookAuthor) === target,
  );
}
