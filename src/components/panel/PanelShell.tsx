"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { PanelSidebar } from "./PanelSidebar";

export function PanelShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  if (pathname === "/panel/giris") {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#f7f4ef] md:flex-row">
      <PanelSidebar />
      <div className="flex flex-1 flex-col">
        <header className="border-b border-lila/40 bg-white px-6 py-4 md:hidden">
          <Link href="/" className="font-sans text-sm text-mor-600">
            ← Siteye dön
          </Link>
        </header>
        <div className="flex-1 p-6 md:p-8 lg:p-10">{children}</div>
      </div>
    </div>
  );
}
