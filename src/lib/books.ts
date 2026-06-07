import { getAllPosts } from "./mdx";
import type { PostMeta } from "./types";

/** Her inceleme = kulübün okuduğu bir kitap. Liste incelemelerden otomatik üretilir. */
export function getReviewedBooks(): PostMeta[] {
  return getAllPosts();
}
