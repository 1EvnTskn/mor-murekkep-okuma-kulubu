import Link from "next/link";
import { getSiteSettings } from "@/lib/settings";
import { navItems } from "@/lib/nav-items";
import { Logo } from "./Logo";
import { NavLink } from "./NavLink";
import { SocialIcons } from "./SocialIcons";

export function Navbar() {
  const settings = getSiteSettings();
  const hasSocial = Boolean(settings.instagramUrl || settings.oneKUrl);

  return (
    <header className="sticky top-0 z-50 border-b border-lila/40 bg-white/95 shadow-sm shadow-mor/5 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4 md:gap-6 md:px-10 md:py-5">
        <Link href="/" className="group flex min-w-0 shrink-0 items-center gap-3">
          <Logo size="sm" />
          <div className="hidden min-w-0 sm:block">
            <span className="block truncate font-serif text-lg font-semibold leading-tight text-mor-900 transition-colors group-hover:text-mor">
              Mor Mürekkep
            </span>
            <span className="block font-sans text-[10px] font-medium tracking-[0.2em] text-mor-500 uppercase">
              Okuma Kulübü
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-1 md:gap-2">
          <ul className="flex items-center gap-0.5">
            {navItems.map((item) => (
              <li key={item.href}>
                <NavLink href={item.href}>{item.label}</NavLink>
              </li>
            ))}
          </ul>

          {hasSocial && (
            <>
              <span
                className="mx-1 hidden h-4 w-px bg-lila/50 md:mx-2 md:block"
                aria-hidden="true"
              />
              <SocialIcons
                instagramUrl={settings.instagramUrl}
                oneKUrl={settings.oneKUrl}
              />
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
