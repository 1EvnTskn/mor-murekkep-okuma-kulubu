import Image from "next/image";
import Link from "next/link";
import type { Author } from "@/lib/types";

interface AuthorCardProps {
  author: Author;
}

function lifespan(author: Author): string | null {
  if (!author.birthYear && !author.deathYear) return null;
  if (author.birthYear && author.deathYear) return `${author.birthYear} – ${author.deathYear}`;
  if (author.birthYear) return `${author.birthYear} –`;
  return `– ${author.deathYear}`;
}

export function AuthorCard({ author }: AuthorCardProps) {
  const years = lifespan(author);
  const excerpt = author.bio.split("\n\n")[0] ?? author.bio;

  return (
    <Link href={`/yazarlar/${author.slug}`} className="group block h-full">
      <article className="flex h-full flex-col overflow-hidden rounded-lg border border-lila/40 bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-lila/70 hover:shadow-md">
        <div className="flex items-center gap-5 p-6">
          {author.photo ? (
            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full ring-2 ring-lila/50">
              <Image
                src={author.photo}
                alt={author.name}
                fill
                className="object-cover"
                sizes="80px"
              />
            </div>
          ) : (
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-lila/35 to-mor-50 ring-2 ring-lila/50">
              <span className="font-serif text-3xl font-semibold text-mor/35" aria-hidden="true">
                {author.name.charAt(0)}
              </span>
            </div>
          )}

          <div className="min-w-0">
            <h3 className="font-serif text-xl font-semibold text-mor-900 transition-colors group-hover:text-mor">
              {author.name}
            </h3>
            {author.nationality && (
              <p className="mt-1 font-sans text-sm text-mor-600">{author.nationality}</p>
            )}
            {years && (
              <p className="mt-1 font-sans text-xs tracking-wide text-mor-500 uppercase">{years}</p>
            )}
          </div>
        </div>

        <div className="flex flex-1 flex-col border-t border-lila/30 px-6 py-5">
          <p className="flex-1 font-sans text-sm leading-relaxed text-mor-800/75 line-clamp-3">
            {excerpt}
          </p>
          <span className="mt-4 inline-flex items-center font-sans text-sm font-semibold text-mor transition-colors group-hover:text-mor-600">
            Yazarı tanı
            <span className="ml-1 transition-transform group-hover:translate-x-0.5" aria-hidden="true">
              →
            </span>
          </span>
        </div>
      </article>
    </Link>
  );
}
