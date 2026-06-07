"use client";

import { useCallback, useEffect, useState } from "react";
import type { Quote } from "@/lib/types";

interface QuoteGalleryProps {
  quotes: Quote[];
}

export function QuoteGallery({ quotes }: QuoteGalleryProps) {
  const [index, setIndex] = useState(0);
  const total = quotes.length;
  const quote = quotes[index];

  const goTo = useCallback(
    (next: number) => {
      if (total === 0) return;
      setIndex(((next % total) + total) % total);
    },
    [total],
  );

  const goNext = useCallback(() => goTo(index + 1), [goTo, index]);
  const goPrev = useCallback(() => goTo(index - 1), [goTo, index]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goNext, goPrev]);

  if (!quote) return null;

  const blobPosition = index % 3;

  return (
    <div className="quotes-gallery">
      <div
        className={`quotes-gallery-blob quotes-gallery-blob--${blobPosition}`}
        aria-hidden="true"
      />

      <div className="relative mx-auto flex min-h-[min(72vh,620px)] max-w-4xl flex-col items-center justify-center px-6 py-16 md:px-10">
        <p className="mb-10 font-sans text-xs font-medium tracking-[0.3em] text-mor/60 uppercase">
          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </p>

        <figure key={quote.id} className="quote-gallery-slide w-full text-center">
          <span className="quote-gallery-mark" aria-hidden="true">
            &ldquo;
          </span>

          <blockquote className="relative font-serif text-2xl font-medium italic leading-relaxed text-mor-900 md:text-4xl md:leading-snug lg:text-[2.75rem] lg:leading-snug">
            {quote.text}
          </blockquote>

          <figcaption className="quote-gallery-caption">
            <cite className="not-italic">
              <span className="block font-serif text-lg font-semibold text-mor-800 md:text-xl">
                {quote.bookTitle}
              </span>
              <span className="mt-2 block font-sans text-sm tracking-wide text-mor-600">
                {quote.bookAuthor}
              </span>
            </cite>
          </figcaption>
        </figure>

        <div className="mt-14 flex items-center gap-5">
          <button
            type="button"
            onClick={goPrev}
            className="quote-gallery-nav"
            aria-label="Önceki alıntı"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="M12.5 15L7.5 10L12.5 5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <div className="flex gap-2" role="tablist" aria-label="Alıntılar">
            {quotes.map((q, i) => (
              <button
                key={q.id}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`${q.bookTitle} alıntısı`}
                onClick={() => goTo(i)}
                className={`quote-gallery-dot ${i === index ? "quote-gallery-dot--active" : ""}`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={goNext}
            className="quote-gallery-nav"
            aria-label="Sonraki alıntı"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="M7.5 15L12.5 10L7.5 5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>

      <div className="quotes-gallery-strip mx-auto max-w-5xl px-6 pb-16 md:px-10">
        <p className="mb-4 text-center font-sans text-[10px] font-semibold tracking-[0.25em] text-mor/50 uppercase">
          Tüm alıntılar
        </p>
        <div className="quotes-gallery-strip-scroll flex gap-3 overflow-x-auto pb-2">
          {quotes.map((q, i) => (
            <button
              key={q.id}
              type="button"
              onClick={() => goTo(i)}
              className={`quote-gallery-chip ${i === index ? "quote-gallery-chip--active" : ""}`}
            >
              <span className="block font-serif text-sm font-medium leading-snug">
                {q.text.length > 48 ? `${q.text.slice(0, 48)}…` : q.text}
              </span>
              <span className="mt-2 block font-sans text-[10px] tracking-wide text-mor-500 uppercase">
                {q.bookTitle}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
