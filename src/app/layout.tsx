import type { Metadata } from "next";
import { Cormorant_Garamond, Source_Sans_3 } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { SiteShell } from "@/components/SiteShell";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Mor Mürekkep Okuma Kulübü",
    template: "%s | Mor Mürekkep Okuma Kulübü",
  },
  description:
    "Sayfalar arasında gezinen, kelimelerle beslenen bir okuma kulübü. Kitap incelemeleri, alıntılar ve okuma notları.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${cormorant.variable} ${sourceSans.variable} h-full`}>
      <body className="flex min-h-full flex-col bg-krem font-sans text-mor-900 antialiased">
        <SiteShell navbar={<Navbar />} footer={<Footer />}>
          {children}
        </SiteShell>
      </body>
    </html>
  );
}
