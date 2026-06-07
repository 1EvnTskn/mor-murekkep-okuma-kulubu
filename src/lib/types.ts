export interface PostMeta {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  coverImage?: string;
  bookAuthor?: string;
  featured?: boolean;
  bookOfMonth?: boolean;
  draft?: boolean;
}

export interface Post extends PostMeta {
  content: string;
}

export interface Quote {
  id: string;
  text: string;
  bookTitle: string;
  bookAuthor: string;
}

export interface Author {
  slug: string;
  name: string;
  photo?: string;
  birthYear?: string;
  deathYear?: string;
  nationality?: string;
  bio: string;
  works: string[];
}
