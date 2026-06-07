"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import type { Post } from "@/lib/types";
import { PanelCard } from "./panel/PanelCard";

interface BookReviewFormProps {
  initial?: Post;
}

export function BookReviewForm({ initial }: BookReviewFormProps) {
  const router = useRouter();
  const isEdit = Boolean(initial);
  const fileRef = useRef<HTMLInputElement>(null);

  const [coverImage, setCoverImage] = useState(initial?.coverImage ?? "");
  const [coverPreview, setCoverPreview] = useState<string | null>(initial?.coverImage ?? null);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<{ slug: string; url: string } | null>(null);

  async function onFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError(null);
    setCoverPreview(URL.createObjectURL(file));

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setCoverImage(data.url);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Görsel yüklenemedi.");
      if (!initial?.coverImage) setCoverPreview(null);
    } finally {
      setUploading(false);
    }
  }

  async function submitData(form: FormData) {
    const payload = {
      title: form.get("title"),
      bookAuthor: form.get("bookAuthor"),
      excerpt: form.get("excerpt"),
      date: form.get("date"),
      author: form.get("author"),
      bookOfMonth: form.get("bookOfMonth") === "on",
      coverImage,
      body: form.get("body"),
    };

    const url = isEdit ? `/api/blog/${initial!.slug}` : "/api/blog";
    const method = isEdit ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error);
    return data as { slug: string; url: string };
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setSuccess(null);

    const form = new FormData(e.currentTarget);

    try {
      const data = await submitData(form);
      setSuccess({ slug: data.slug, url: data.url });
      if (!isEdit) {
        (e.target as HTMLFormElement).reset();
        setCoverImage("");
        setCoverPreview(null);
        if (fileRef.current) fileRef.current.value = "";
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Kayıt başarısız.");
    } finally {
      setSaving(false);
    }
  }

  async function onDelete() {
    if (!initial || !confirm(`"${initial.title}" incelemesini silmek istediğinize emin misiniz?`)) {
      return;
    }

    setDeleting(true);
    setError(null);

    try {
      const res = await fetch(`/api/blog/${initial.slug}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      router.push("/panel/incelemeler");
      router.refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Silinemedi.");
      setDeleting(false);
    }
  }

  const today = new Date().toISOString().slice(0, 10);
  const reviewerName = initial?.author ?? "";
  const reviewDate =
    typeof initial?.date === "string" && initial.date.length > 0
      ? initial.date.slice(0, 10)
      : today;

  return (
    <form onSubmit={onSubmit} className="max-w-2xl space-y-5">
      <PanelCard>
        <h3 className="font-serif text-lg font-semibold text-mor-900">1. Kapak görseli</h3>
        <p className="mt-1 font-sans text-sm text-mor-600">
          {isEdit ? "Yeni görsel seçerek değiştirebilirsiniz." : "Bilgisayarınızdan bir görsel seçin."}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <button type="button" onClick={() => fileRef.current?.click()} disabled={uploading} className="btn-secondary">
            {uploading ? "Yükleniyor..." : isEdit ? "Görseli değiştir" : "Görsel seç"}
          </button>
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={onFileSelect} />
          {coverImage && <span className="font-sans text-sm text-green-700">✓ Kapak mevcut</span>}
        </div>
        {coverPreview && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={coverPreview} alt="" className="mt-4 max-h-48 rounded-md object-contain" />
        )}
      </PanelCard>

      <PanelCard className="space-y-4">
        <h3 className="font-serif text-lg font-semibold text-mor-900">2. Kitap bilgileri</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block font-sans text-sm font-medium text-mor-800">Kitap adı *</label>
            <input name="title" required defaultValue={initial?.title} className="input-field" />
          </div>
          <div>
            <label className="mb-1 block font-sans text-sm font-medium text-mor-800">Yazar *</label>
            <input name="bookAuthor" required defaultValue={initial?.bookAuthor} className="input-field" />
          </div>
        </div>
        <div>
          <label className="mb-1 block font-sans text-sm font-medium text-mor-800">Kısa özet *</label>
          <textarea name="excerpt" required rows={2} defaultValue={initial?.excerpt} className="input-field" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block font-sans text-sm font-medium text-mor-800">Tarih</label>
            <input
              type="date"
              name="date"
              defaultValue={reviewDate}
              className="input-field"
            />
          </div>
          <div>
            <label className="mb-1 block font-sans text-sm font-medium text-mor-800">İnceleyen *</label>
            <input
              name="author"
              required
              defaultValue={reviewerName}
              placeholder="İncelemeyi yazan kişinin adı"
              className="input-field"
            />
          </div>
        </div>
        <label className="flex items-center gap-2 font-sans text-sm text-mor-800">
          <input
            type="checkbox"
            name="bookOfMonth"
            defaultChecked={initial?.bookOfMonth}
            className="accent-mor"
          />
          Ayın kitabı olarak işaretle
        </label>
      </PanelCard>

      <PanelCard>
        <h3 className="mb-3 font-serif text-lg font-semibold text-mor-900">3. İnceleme metni</h3>
        <textarea
          name="body"
          required
          rows={12}
          defaultValue={initial?.content}
          className="input-field font-mono text-sm"
        />
      </PanelCard>

      {error && <p className="font-sans text-sm text-red-600">{error}</p>}

      {success && (
        <PanelCard className="border-green-200 bg-green-50">
          <p className="font-sans font-medium text-green-800">
            {isEdit ? "Değişiklikler kaydedildi!" : "İnceleme kaydedildi!"}
          </p>
          <div className="mt-3 flex gap-4">
            <Link href={success.url} className="font-sans text-sm text-mor underline">Sitede gör</Link>
            <Link href="/panel/incelemeler" className="font-sans text-sm text-mor underline">Tüm incelemeler</Link>
          </div>
        </PanelCard>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" disabled={saving || uploading || deleting} className="btn-primary">
          {saving ? "Kaydediliyor..." : isEdit ? "Değişiklikleri kaydet" : "Kaydet ve yayınla"}
        </button>
        {isEdit && (
          <button
            type="button"
            onClick={onDelete}
            disabled={saving || deleting}
            className="rounded-md border border-red-200 bg-white px-5 py-3 font-sans text-sm font-medium text-red-600 hover:bg-red-50 disabled:opacity-50"
          >
            {deleting ? "Siliniyor..." : "İncelemeyi sil"}
          </button>
        )}
      </div>
    </form>
  );
}
