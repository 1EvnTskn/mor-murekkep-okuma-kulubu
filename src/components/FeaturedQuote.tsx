import type { Quote } from "@/lib/types";

interface FeaturedQuoteProps {
  quote: Quote;
}

export function FeaturedQuote({ quote }: FeaturedQuoteProps) {
  return (
    <figure className="quote-featured relative mx-auto max-w-4xl text-center">
      <span
        className="pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 font-serif text-[8rem] leading-none text-mor/8 select-none md:text-[10rem]"
        aria-hidden="true"
      >
        &ldquo;
      </span>

      <blockquote className="relative font-serif text-2xl font-medium italic leading-relaxed text-mor-900 md:text-3xl md:leading-snug lg:text-4xl lg:leading-snug">
        {quote.text}
      </blockquote>

      <figcaption className="relative mt-10">
        <div className="mx-auto mb-4 h-px w-16 bg-gradient-to-r from-transparent via-mor/40 to-transparent" />
        <cite className="not-italic">
          <span className="block font-serif text-lg font-semibold text-mor-800">
            {quote.bookTitle}
          </span>
          <span className="mt-1 block font-sans text-sm tracking-wide text-mor-600">
            {quote.bookAuthor}
          </span>
        </cite>
      </figcaption>
    </figure>
  );
}
