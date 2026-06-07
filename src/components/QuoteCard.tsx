import type { Quote } from "@/lib/types";

interface QuoteCardProps {
  quote: Quote;
}

export function QuoteCard({ quote }: QuoteCardProps) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-lg border border-lila/40 bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-lila/70 hover:shadow-md">
      <div className="flex aspect-[4/3] w-full items-center justify-center bg-gradient-to-br from-lila/25 to-mor-50 px-8">
        <blockquote className="text-center font-serif text-lg font-medium italic leading-snug text-mor-900 line-clamp-5 md:text-xl">
          {quote.text}
        </blockquote>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="font-sans text-xs font-medium tracking-wider text-mor-500 uppercase">
          Alıntı
        </p>

        <h3 className="mt-2 font-serif text-xl font-semibold leading-snug text-mor-900">
          {quote.bookTitle}
        </h3>

        <p className="mt-1 font-sans text-sm text-mor-600">{quote.bookAuthor}</p>
      </div>
    </article>
  );
}
