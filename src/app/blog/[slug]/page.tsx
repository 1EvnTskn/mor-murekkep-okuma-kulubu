import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MdxContent } from "@/components/MdxContent";
import { findAuthorByBookAuthor } from "@/lib/authors";
import { getAllPosts, getPostBySlug } from "@/lib/mdx";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post || post.draft) notFound();

  const bookAuthorProfile = post.bookAuthor ? findAuthorByBookAuthor(post.bookAuthor) : null;

  return (
    <article>
      {post.coverImage && (
        <div className="relative h-56 w-full overflow-hidden bg-murekkep-light md:h-72">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-krem/90 via-krem/20 to-transparent" />
        </div>
      )}

      <header
        className={`mx-auto max-w-3xl px-6 text-center md:px-10 ${
          post.coverImage ? "-mt-16 relative pb-10 md:-mt-20" : "pt-16 pb-10 md:pt-20"
        }`}
      >
        <Link
          href="/incelemeler"
          className="inline-flex items-center font-sans text-sm font-medium text-mor transition-colors hover:text-mor-600"
        >
          ← Tüm incelemeler
        </Link>

        <time className="mt-6 block font-sans text-xs font-medium tracking-[0.2em] text-mor-500 uppercase">
          {new Date(post.date).toLocaleDateString("tr-TR", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </time>

        <h1 className="mt-4 font-serif text-4xl font-bold leading-tight tracking-tight text-mor-900 md:text-5xl">
          {post.title}
        </h1>

        {post.bookAuthor && (
          <p className="mt-3 font-sans text-lg text-mor-600">
            {bookAuthorProfile ? (
              <Link
                href={`/yazarlar/${bookAuthorProfile.slug}`}
                className="transition-colors hover:text-mor"
              >
                {post.bookAuthor}
              </Link>
            ) : (
              post.bookAuthor
            )}
          </p>
        )}

        <p className="mt-2 font-sans text-sm text-mor-500">İnceleme: {post.author}</p>
      </header>

      <div className="mx-auto max-w-3xl border-t border-lila/40 px-6 pb-20 pt-10 md:px-10">
        <div className="prose prose-murekkep prose-lg max-w-none font-sans leading-[1.9] prose-headings:font-serif prose-headings:font-semibold prose-headings:tracking-tight prose-p:text-mor-800/90 prose-a:text-mor prose-a:no-underline hover:prose-a:underline prose-blockquote:border-lila prose-blockquote:font-serif prose-blockquote:italic prose-blockquote:text-mor-700">
          <MdxContent source={post.content} />
        </div>
      </div>
    </article>
  );
}
