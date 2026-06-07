"use client";

import { useState } from "react";
import type { Quote } from "@/lib/types";
import { PanelCard } from "./PanelCard";

export function QuotesEditor({ initialQuotes }: { initialQuotes: Quote[] }) {
  const [quotes, setQuotes] = useState(
    initialQuotes.map((q) => ({ text: q.text, bookTitle: q.bookTitle, bookAuthor: q.bookAuthor })),
  );
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  function addQuote() {
    setQuotes([...quotes, { text: "", bookTitle: "", bookAuthor: "" }]);
  }

  function removeQuote(i: number) {
    setQuotes(quotes.filter((_, idx) => idx !== i));
  }

  function update(i: number, field: string, value: string) {
    setQuotes(quotes.map((q, idx) => (idx === i ? { ...q, [field]: value } : q)));
  }

  async function save() {
    setSaving(true);
    setMessage(null);
    try {
      const res = await fetch("/api/quotes", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quotes }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setMessage({ type: "ok", text: "Alıntılar kaydedildi." });
    } catch (e) {
      setMessage({ type: "err", text: e instanceof Error ? e.message : "Kayıt başarısız." });
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-4">
      {quotes.map((q, i) => (
        <PanelCard key={i}>
          <div className="mb-3 flex items-center justify-between">
            <span className="font-sans text-xs font-medium text-mor-500">Alıntı {i + 1}</span>
            <button
              type="button"
              onClick={() => removeQuote(i)}
              className="font-sans text-xs text-red-500 hover:underline"
            >
              Sil
            </button>
          </div>
          <textarea
            value={q.text}
            onChange={(e) => update(i, "text", e.target.value)}
            rows={3}
            placeholder="Alıntı metni..."
            className="input-field"
          />
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <input
              value={q.bookTitle}
              onChange={(e) => update(i, "bookTitle", e.target.value)}
              placeholder="Kitap adı"
              className="input-field"
            />
            <input
              value={q.bookAuthor}
              onChange={(e) => update(i, "bookAuthor", e.target.value)}
              placeholder="Yazar"
              className="input-field"
            />
          </div>
        </PanelCard>
      ))}

      <button type="button" onClick={addQuote} className="btn-secondary w-full sm:w-auto">
        + Yeni alıntı ekle
      </button>

      {message && (
        <p className={`font-sans text-sm ${message.type === "ok" ? "text-green-700" : "text-red-600"}`}>
          {message.text}
        </p>
      )}

      <button type="button" onClick={save} disabled={saving} className="btn-primary">
        {saving ? "Kaydediliyor..." : "Tümünü kaydet"}
      </button>
    </div>
  );
}
