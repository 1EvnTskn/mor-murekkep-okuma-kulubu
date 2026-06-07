"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PanelLogout } from "./PanelLogout";

const links = [
  { href: "/panel", label: "Başlangıç", icon: "⌂", exact: true },
  { href: "/panel/incelemeler", label: "İncelemeler", icon: "📚" },
  { href: "/panel/incelemeler/yeni", label: "Yeni İnceleme", icon: "＋" },
  { href: "/panel/alintilar", label: "Alıntılar", icon: "💬" },
  { href: "/panel/yazarlar", label: "Yazarlar", icon: "✒" },
  { href: "/panel/ayarlar", label: "Ayarlar", icon: "⚙" },
];

export function PanelSidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex w-full shrink-0 flex-col border-b border-lila/40 bg-white md:w-60 md:border-b-0 md:border-r lg:w-64">
      <div className="flex items-center gap-3 border-b border-lila/30 px-5 py-5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.png" alt="" className="h-10 w-10 object-contain" />
        <div>
          <p className="font-serif text-base font-semibold leading-tight text-mor-900">
            Yönetim
          </p>
          <p className="font-sans text-[11px] tracking-wide text-mor-500 uppercase">
            Mor Mürekkep
          </p>
        </div>
      </div>

      <nav className="flex gap-1 overflow-x-auto p-3 md:flex-col md:overflow-visible md:p-4">
        {links.map((link) => {
          const active = link.exact
            ? pathname === link.href
            : pathname.startsWith(link.href);

          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex shrink-0 items-center gap-2.5 rounded-md px-3 py-2.5 font-sans text-sm transition-colors md:shrink ${
                active
                  ? "bg-mor font-medium text-krem"
                  : "text-mor-800 hover:bg-lila/25"
              }`}
            >
              <span className="text-base leading-none" aria-hidden="true">
                {link.icon}
              </span>
              {link.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto hidden space-y-1 border-t border-lila/30 p-4 md:block">
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-2 rounded-md px-3 py-2 font-sans text-sm text-mor-600 transition-colors hover:bg-lila/20 hover:text-mor"
        >
          <span aria-hidden="true">↗</span>
          Siteyi görüntüle
        </Link>
        <Link
          href="/okuduklarimiz"
          target="_blank"
          className="flex items-center gap-2 rounded-md px-3 py-2 font-sans text-sm text-mor-600 transition-colors hover:bg-lila/20 hover:text-mor"
        >
          <span aria-hidden="true">↗</span>
          Okuduklarımız rafı
        </Link>
        <Link
          href="/yazarlar"
          target="_blank"
          className="flex items-center gap-2 rounded-md px-3 py-2 font-sans text-sm text-mor-600 transition-colors hover:bg-lila/20 hover:text-mor"
        >
          <span aria-hidden="true">↗</span>
          Yazarlar sayfası
        </Link>
        <PanelLogout />
      </div>
    </aside>
  );
}
