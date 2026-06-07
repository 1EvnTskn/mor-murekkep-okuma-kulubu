import Image from "next/image";
import Link from "next/link";
import type { PostMeta } from "@/lib/types";

interface ReviewCardProps {
  post: PostMeta;
}

export function ReviewCard({ post }: ReviewCardProps) {
  return (
    <Link href={`/blog/${post.slug}`} className="group block h-full">
      <article className="flex h-full flex-col overflow-hidden rounded-lg border border-lila/40 bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-lila/70 hover:shadow-md">
        {post.coverImage ? (
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-murekkep-light">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          </div>
        ) : (
          <div className="flex aspect-[4/3] w-full items-center justify-center bg-gradient-to-br from-lila/30 to-mor-50">
            <span className="font-serif text-4xl font-semibold text-mor/25" aria-hidden="true">
              M
            </span>
          </div>
        )}

        <div className="flex flex-1 flex-col p-6">
          <time className="font-sans text-xs font-medium tracking-wider text-mor-500 uppercase">
            {new Date(post.date).toLocaleDateString("tr-TR", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </time>

          <h3 className="mt-2 font-serif text-xl font-semibold leading-snug text-mor-900 transition-colors group-hover:text-mor">
            {post.title}
          </h3>

          {post.bookAuthor && (
            <p className="mt-1 font-sans text-sm text-mor-600">{post.bookAuthor}</p>
          )}

          <p className="mt-3 flex-1 font-sans text-sm leading-relaxed text-mor-800/75 line-clamp-3">
            {post.excerpt}
          </p>

          <span className="mt-4 inline-flex items-center font-sans text-sm font-semibold text-mor transition-colors group-hover:text-mor-600">
            İncelemeyi oku
            <span className="ml-1 transition-transform group-hover:translate-x-0.5" aria-hidden="true">
              →
            </span>
          </span>
        </div>
      </article>
    </Link>
  );
}
