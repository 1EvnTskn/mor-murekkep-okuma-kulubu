"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Giriş başarısız.");
        return;
      }

      const from = searchParams.get("from") || "/panel";
      router.push(from);
      router.refresh();
    } catch {
      setError("Bağlantı hatası. Site çalışıyor mu?");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="w-full max-w-sm">
      <label className="mb-2 block font-sans text-sm font-medium text-mor-800">
        Yönetici şifresi
      </label>
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
        autoFocus
        placeholder="••••••••"
        className="input-field"
      />

      {error && (
        <p className="mt-3 font-sans text-sm text-red-600">{error}</p>
      )}

      <button type="submit" disabled={loading} className="btn-primary mt-6 w-full">
        {loading ? "Giriş yapılıyor..." : "Panele gir"}
      </button>
    </form>
  );
}
