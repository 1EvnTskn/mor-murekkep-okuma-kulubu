"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function PanelLogout() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function logout() {
    setLoading(true);
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/panel/giris");
    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={logout}
      disabled={loading}
      className="flex w-full items-center gap-2 rounded-md px-3 py-2 font-sans text-sm text-mor-600 transition-colors hover:bg-red-50 hover:text-red-600"
    >
      <span aria-hidden="true">⎋</span>
      {loading ? "Çıkış..." : "Çıkış yap"}
    </button>
  );
}
