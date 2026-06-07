import { getSiteSettings } from "@/lib/settings";

export function Footer() {
  const settings = getSiteSettings();
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-lila/25 bg-krem">
      <div className="mx-auto max-w-6xl px-6 py-10 md:px-10 md:py-12">
        <p className="mx-auto max-w-md text-center font-serif text-sm italic leading-relaxed text-mor-600 md:text-base">
          {settings.footerTagline}
        </p>
        <p className="mt-6 text-center font-sans text-[11px] tracking-wide text-mor-400">
          © {year} Mor Mürekkep Okuma Kulübü
        </p>
      </div>
    </footer>
  );
}
