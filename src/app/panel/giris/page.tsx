import { LoginForm } from "@/components/panel/LoginForm";
import { Suspense } from "react";

export const metadata = {
  title: "Yönetici Girişi",
};

export default function GirisPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f7f4ef] px-6">
      <div className="w-full max-w-md rounded-lg border border-lila/40 bg-white p-8 shadow-sm">
        <div className="mb-8 text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="" className="mx-auto h-16 w-16 object-contain" />
          <h1 className="mt-4 font-serif text-2xl font-bold text-mor-900">Yönetim Paneli</h1>
          <p className="mt-2 font-sans text-sm text-mor-600">
            Bu alana yalnızca yetkili yöneticiler erişebilir.
          </p>
        </div>

        <Suspense fallback={<p className="text-center text-sm text-mor-500">Yükleniyor...</p>}>
          <LoginForm />
        </Suspense>

        <p className="mt-8 text-center font-sans text-xs text-mor-500">
          <a href="/" className="hover:text-mor hover:underline">
            ← Siteye dön
          </a>
        </p>
      </div>
    </div>
  );
}
