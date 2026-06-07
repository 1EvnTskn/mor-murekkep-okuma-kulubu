import Image from "next/image";
import Link from "next/link";
import type { Post } from "@/lib/types";

interface BookOfMonthProps {
  post: Post;
}

export function BookOfMonth({ post }: BookOfMonthProps) {
  return (
    <section className="relative overflow-hidden rounded-xl border border-lila/50 bg-white shadow-sm">
      <div
        className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-mor/8 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative grid gap-10 p-8 md:grid-cols-2 md:items-center md:p-12">
        <div>
          <span className="inline-block rounded-full bg-mor/10 px-3 py-1 font-sans text-xs font-semibold tracking-[0.15em] text-mor uppercase">
            Ayın Kitabı
          </span>

          <div className="relative mt-6">
            {post.coverImage ? (
              <div className="relative mx-auto aspect-[2/3] max-w-[280px] overflow-hidden rounded-lg shadow-lg ring-1 ring-lila/40">
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 80vw, 280px"
                  priority
                />
              </div>
            ) : (
              <div className="mx-auto flex aspect-[2/3] max-w-[280px] items-center justify-center rounded-lg bg-gradient-to-br from-lila/30 to-mor-50">
                <span className="font-serif text-5xl font-semibold text-mor/25" aria-hidden="true">
                  M
                </span>
              </div>
            )}
          </div>
        </div>

        <div>
          <h2 className="font-serif text-3xl font-bold leading-tight text-mor-900 md:text-4xl">
            {post.title}
          </h2>
          {post.bookAuthor && (
            <p className="mt-2 font-sans text-lg text-mor-600">{post.bookAuthor}</p>
          )}

          <p className="mt-6 font-sans text-base leading-relaxed text-mor-800/85 md:text-lg md:leading-8">
            {post.excerpt}
          </p>

          <Link href={`/blog/${post.slug}`} className="btn-primary mt-8">
            İncelemeyi Oku
          </Link>
        </div>
      </div>
    </section>
  );
}
