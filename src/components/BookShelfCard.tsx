import Image from "next/image";
import Link from "next/link";
import type { PostMeta } from "@/lib/types";

interface BookShelfCardProps {
  book: PostMeta;
}

export function BookShelfCard({ book }: BookShelfCardProps) {
  const year = new Date(book.date).getFullYear();

  return (
    <Link href={`/blog/${book.slug}`} className="group block">
      <article className="flex flex-col items-center text-center">
        <div className="relative w-full max-w-[200px]">
          {book.bookOfMonth && (
            <span className="absolute -top-2 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-mor px-2.5 py-0.5 font-sans text-[10px] font-semibold tracking-wider text-white uppercase">
              Ayın kitabı
            </span>
          )}

          {book.coverImage ? (
            <div className="relative mx-auto aspect-[2/3] w-full overflow-hidden rounded-md shadow-md ring-1 ring-lila/50 transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-lg group-hover:ring-lila/80">
              <Image
                src={book.coverImage}
                alt={book.title}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 45vw, 200px"
              />
            </div>
          ) : (
            <div className="relative mx-auto flex aspect-[2/3] w-full items-center justify-center rounded-md bg-gradient-to-br from-lila/30 to-mor-50 shadow-md ring-1 ring-lila/50 transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-lg">
              <span className="font-serif text-5xl font-semibold text-mor/20" aria-hidden="true">
                M
              </span>
            </div>
          )}
        </div>

        <h3 className="mt-5 font-serif text-lg font-semibold leading-snug text-mor-900 transition-colors group-hover:text-mor md:text-xl">
          {book.title}
        </h3>

        {book.bookAuthor && (
          <p className="mt-1 font-sans text-sm text-mor-600">{book.bookAuthor}</p>
        )}

        <p className="mt-2 font-sans text-xs tracking-wide text-mor-500 uppercase">
          {year} · İncelemeyi oku →
        </p>
      </article>
    </Link>
  );
}
