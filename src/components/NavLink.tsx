"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavLinkProps {
  href: string;
  children: React.ReactNode;
}

const mobileLabels: Record<string, string> = {
  "/incelemeler": "İnceleme",
  "/okuduklarimiz": "Raf",
  "/yazarlar": "Yazar",
  "/alintilar": "Alıntı",
  "/biz-kimiz": "Biz",
};

export function NavLink({ href, children }: NavLinkProps) {
  const pathname = usePathname();
  const isActive = pathname.startsWith(href);
  const mobileLabel = mobileLabels[href] ?? children;

  return (
    <Link
      href={href}
      className={`relative rounded-md px-2.5 py-2 font-sans text-sm font-medium transition-colors md:px-3.5 ${
        isActive
          ? "bg-mor/10 text-mor"
          : "text-mor-800 hover:bg-lila/25 hover:text-mor"
      }`}
    >
      <span className="hidden md:inline">{children}</span>
      <span className="md:hidden">{mobileLabel}</span>
    </Link>
  );
}
