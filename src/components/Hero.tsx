import Link from "next/link";
import { Logo } from "./Logo";

interface HeroProps {
  title: string;
  subtitle: string;
}

export function Hero({ title, subtitle }: HeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-lila/30 bg-white">
      <div
        className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-mor/8 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-16 right-0 h-64 w-64 rounded-full bg-lila/40 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-24">
        <div className="flex flex-col items-center text-center">
          <Logo size="md" className="mb-6" />
          <h1 className="max-w-3xl font-serif text-4xl font-bold leading-tight tracking-tight text-mor-900 md:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl font-sans text-base leading-relaxed text-mor-700 md:text-lg md:leading-8">
            {subtitle}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/incelemeler" className="btn-primary">
              İncelemeleri keşfet
            </Link>
            <Link href="/alintilar" className="btn-outline">
              Alıntılara göz at
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
