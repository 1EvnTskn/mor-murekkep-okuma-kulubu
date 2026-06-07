import Link from "next/link";

interface SectionHeaderProps {
  title: string;
  href?: string;
  linkLabel?: string;
}

export function SectionHeader({ title, href, linkLabel = "Tümünü gör" }: SectionHeaderProps) {
  return (
    <div className="mb-8 flex items-end justify-between gap-4 border-b border-lila/50 pb-4">
      <h2 className="font-serif text-2xl font-semibold text-mor-900 md:text-3xl">{title}</h2>
      {href && (
        <Link
          href={href}
          className="shrink-0 font-sans text-sm font-medium text-mor transition-colors hover:text-mor-700"
        >
          {linkLabel} →
        </Link>
      )}
    </div>
  );
}
