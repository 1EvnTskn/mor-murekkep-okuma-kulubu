import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ReviewCard } from "@/components/ReviewCard";
import { getAuthorBySlug, getAuthors, getClubReviewsForAuthor } from "@/lib/authors";

interface AuthorPageProps {
  params: Promise<{ slug: string }>;
}

function lifespan(author: { birthYear?: string; deathYear?: string }): string | null {
  if (!author.birthYear && !author.deathYear) return null;
  if (author.birthYear && author.deathYear) return `${author.birthYear} – ${author.deathYear}`;
  if (author.birthYear) return `d. ${author.birthYear}`;
  return `ö. ${author.deathYear}`;
}

export async function generateStaticParams() {
  return getAuthors().map((author) => ({ slug: author.slug }));
}

export async function generateMetadata({ params }: AuthorPageProps) {
  const { slug } = await params;
  const author = getAuthorBySlug(slug);
  if (!author) return {};

  const excerpt = author.bio.split("\n\n")[0] ?? author.bio;

  return {
    title: author.name,
    description: excerpt,
  };
}

export default async function AuthorPage({ params }: AuthorPageProps) {
  const { slug } = await params;
  const author = getAuthorBySlug(slug);

  if (!author) notFound();

  const clubReviews = getClubReviewsForAuthor(author);
  const years = lifespan(author);
  const bioParagraphs = author.bio.split("\n\n").filter(Boolean);

  return (
    <article>
      <header className="border-b border-lila/30 bg-white">
        <div className="mx-auto max-w-4xl px-6 py-12 md:px-10 md:py-16">
          <Link
            href="/yazarlar"
            className="inline-flex items-center font-sans text-sm font-medium text-mor transition-colors hover:text-mor-600"
          >
            ← Tüm yazarlar
          </Link>

          <div className="mt-8 flex flex-col items-center gap-8 text-center md:flex-row md:items-start md:text-left">
            {author.photo ? (
              <div className="relative h-40 w-40 shrink-0 overflow-hidden rounded-full shadow-md ring-2 ring-lila/60 md:h-48 md:w-48">
                <Image
                  src={author.photo}
                  alt={author.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 160px, 192px"
                  priority
                />
              </div>
            ) : (
              <div className="flex h-40 w-40 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-lila/35 to-mor-50 shadow-md ring-2 ring-lila/60 md:h-48 md:w-48">
                <span className="font-serif text-6xl font-semibold text-mor/30" aria-hidden="true">
                  {author.name.charAt(0)}
                </span>
              </div>
            )}

            <div className="min-w-0 flex-1">
              <p className="font-sans text-xs font-semibold tracking-[0.25em] text-mor-500 uppercase">
                Yazar
              </p>
              <h1 className="mt-3 font-serif text-4xl font-bold tracking-tight text-mor-900 md:text-5xl">
                {author.name}
              </h1>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-sans text-sm text-mor-600 md:justify-start">
                {author.nationality && <span>{author.nationality}</span>}
                {author.nationality && years && <span className="text-lila">·</span>}
                {years && <span>{years}</span>}
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-6 py-12 md:px-10 md:py-16">
        <section>
          <h2 className="font-serif text-2xl font-semibold text-mor-900 md:text-3xl">Hayatı</h2>
          <div className="mt-6 space-y-4">
            {bioParagraphs.map((paragraph, index) => (
              <p key={index} className="font-sans text-base leading-[1.9] text-mor-800/90 md:text-lg">
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        {author.works.length > 0 && (
          <section className="mt-14">
            <h2 className="font-serif text-2xl font-semibold text-mor-900 md:text-3xl">
              Önemli eserleri
            </h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {author.works.map((work) => (
                <li
                  key={work}
                  className="rounded-md border border-lila/40 bg-white px-4 py-3 font-sans text-sm text-mor-800 shadow-sm"
                >
                  {work}
                </li>
              ))}
            </ul>
          </section>
        )}

        {clubReviews.length > 0 && (
          <section className="mt-14 border-t border-lila/40 pt-14">
            <h2 className="font-serif text-2xl font-semibold text-mor-900 md:text-3xl">
              Kulüpte okuduklarımız
            </h2>
            <p className="mt-3 font-sans text-sm text-mor-600">
              {author.name} hakkında kulübümüzün yazdığı incelemeler.
            </p>
            <div className="mt-8 grid gap-8 sm:grid-cols-2">
              {clubReviews.map((post) => (
                <ReviewCard key={post.slug} post={post} />
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
