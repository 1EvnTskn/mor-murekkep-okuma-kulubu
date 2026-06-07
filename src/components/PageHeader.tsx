import type { ReactNode } from "react";

interface PageHeaderProps {
  title: string;
  description?: string;
  align?: "left" | "center";
  children?: ReactNode;
}

export function PageHeader({
  title,
  description,
  align = "left",
  children,
}: PageHeaderProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "";

  return (
    <header className={`mb-12 md:mb-14 ${alignClass}`}>
      <p className="font-sans text-xs font-semibold tracking-[0.25em] text-mor uppercase">
        Mor Mürekkep Okuma Kulübü
      </p>
      <h1 className="mt-3 font-serif text-4xl font-bold tracking-tight text-mor-900 md:text-5xl">
        {title}
      </h1>
      {description && (
        <p className={`mt-4 max-w-2xl font-sans text-base leading-relaxed text-mor-700 md:text-lg ${align === "center" ? "mx-auto" : ""}`}>
          {description}
        </p>
      )}
      {children}
    </header>
  );
}
