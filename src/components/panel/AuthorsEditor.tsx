"use client";

import { useRef, useState } from "react";
import { slugify } from "@/lib/slugify";
import type { Author } from "@/lib/types";
import { PanelCard } from "./PanelCard";

type AuthorForm = {
  slug: string;
  name: string;
  photo: string;
  birthYear: string;
  deathYear: string;
  nationality: string;
  bio: string;
  works: string[];
};

function toForm(author: Author): AuthorForm {
  return {
    slug: author.slug,
    name: author.name,
    photo: author.photo ?? "",
    birthYear: author.birthYear ?? "",
    deathYear: author.deathYear ?? "",
    nationality: author.nationality ?? "",
    bio: author.bio,
    works: author.works.length > 0 ? [...author.works] : [""],
  };
}

function emptyAuthor(): AuthorForm {
  return {
    slug: "",
    name: "",
    photo: "",
    birthYear: "",
    deathYear: "",
    nationality: "",
    bio: "",
    works: [""],
  };
}

export function AuthorsEditor({ initialAuthors }: { initialAuthors: Author[] }) {
  const [authors, setAuthors] = useState<AuthorForm[]>(
    initialAuthors.length > 0 ? initialAuthors.map(toForm) : [],
  );
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [uploadingIndex, setUploadingIndex] = useState<number | null>(null);
  const fileRefs = useRef<Record<number, HTMLInputElement | null>>({});

  function addAuthor() {
    setAuthors([...authors, emptyAuthor()]);
  }

  function removeAuthor(index: number) {
    setAuthors(authors.filter((_, i) => i !== index));
  }

  function updateField(index: number, field: keyof AuthorForm, value: string) {
    setAuthors(
      authors.map((author, i) => {
        if (i !== index) return author;

        const next = { ...author, [field]: value };
        if (field === "name" && !author.slug) {
          next.slug = slugify(value);
        }
        return next;
      }),
    );
  }

  function updateWork(authorIndex: number, workIndex: number, value: string) {
    setAuthors(
      authors.map((author, i) => {
        if (i !== authorIndex) return author;
        const works = [...author.works];
        works[workIndex] = value;
        return { ...author, works };
      }),
    );
  }

  function addWork(authorIndex: number) {
    setAuthors(
      authors.map((author, i) =>
        i === authorIndex ? { ...author, works: [...author.works, ""] } : author,
      ),
    );
  }

  function removeWork(authorIndex: number, workIndex: number) {
    setAuthors(
      authors.map((author, i) => {
        if (i !== authorIndex) return author;
        const works = author.works.filter((_, wi) => wi !== workIndex);
        return { ...author, works: works.length > 0 ? works : [""] };
      }),
    );
  }

  async function uploadPhoto(index: number, file: File) {
    setUploadingIndex(index);
    setMessage(null);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      updateField(index, "photo", data.url);
    } catch (e) {
      setMessage({
        type: "err",
        text: e instanceof Error ? e.message : "Fotoğraf yüklenemedi.",
      });
    } finally {
      setUploadingIndex(null);
    }
  }

  async function save() {
    setSaving(true);
    setMessage(null);

    const payload = authors.map((author) => ({
      slug: author.slug.trim(),
      name: author.name.trim(),
      photo: author.photo.trim() || undefined,
      birthYear: author.birthYear.trim() || undefined,
      deathYear: author.deathYear.trim() || undefined,
      nationality: author.nationality.trim() || undefined,
      bio: author.bio.trim(),
      works: author.works.map((work) => work.trim()).filter(Boolean),
    }));

    try {
      const res = await fetch("/api/authors", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ authors: payload }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setMessage({ type: "ok", text: "Yazarlar kaydedildi." });
    } catch (e) {
      setMessage({ type: "err", text: e instanceof Error ? e.message : "Kayıt başarısız." });
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-4">
      {authors.length === 0 && (
        <PanelCard className="text-center">
          <p className="font-sans text-sm text-mor-600">Henüz yazar profili yok.</p>
        </PanelCard>
      )}

      {authors.map((author, index) => (
        <PanelCard key={index}>
          <div className="mb-4 flex items-center justify-between gap-3">
            <span className="font-sans text-xs font-medium text-mor-500">
              Yazar {index + 1}
            </span>
            <button
              type="button"
              onClick={() => removeAuthor(index)}
              className="font-sans text-xs text-red-500 hover:underline"
            >
              Sil
            </button>
          </div>

          <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
            <div className="shrink-0">
              {author.photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={author.photo}
                  alt=""
                  className="h-24 w-24 rounded-full object-cover ring-2 ring-lila/50"
                />
              ) : (
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-lila/25 font-serif text-3xl text-mor/30">
                  {author.name.charAt(0) || "?"}
                </div>
              )}
              <button
                type="button"
                onClick={() => fileRefs.current[index]?.click()}
                disabled={uploadingIndex === index}
                className="btn-secondary mt-3 !px-3 !py-1.5 text-xs"
              >
                {uploadingIndex === index ? "Yükleniyor..." : "Fotoğraf seç"}
              </button>
              <input
                ref={(el) => {
                  fileRefs.current[index] = el;
                }}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) uploadPhoto(index, file);
                }}
              />
            </div>

            <div className="min-w-0 flex-1 space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-sans text-sm font-medium text-mor-800">
                    Ad soyad *
                  </label>
                  <input
                    value={author.name}
                    onChange={(e) => updateField(index, "name", e.target.value)}
                    className="input-field"
                    placeholder="Sabahattin Ali"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-sans text-sm font-medium text-mor-800">
                    URL slug *
                  </label>
                  <input
                    value={author.slug}
                    onChange={(e) => updateField(index, "slug", e.target.value)}
                    className="input-field"
                    placeholder="sabahattin-ali"
                  />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <input
                  value={author.birthYear}
                  onChange={(e) => updateField(index, "birthYear", e.target.value)}
                  className="input-field"
                  placeholder="Doğum yılı"
                />
                <input
                  value={author.deathYear}
                  onChange={(e) => updateField(index, "deathYear", e.target.value)}
                  className="input-field"
                  placeholder="Ölüm yılı"
                />
                <input
                  value={author.nationality}
                  onChange={(e) => updateField(index, "nationality", e.target.value)}
                  className="input-field"
                  placeholder="Uyruk / kimlik"
                />
              </div>

              <div>
                <label className="mb-1 block font-sans text-sm font-medium text-mor-800">
                  Biyografi *
                </label>
                <textarea
                  value={author.bio}
                  onChange={(e) => updateField(index, "bio", e.target.value)}
                  rows={5}
                  className="input-field"
                  placeholder="Kısa hayat özeti. Paragraflar için boş satır bırakın."
                />
              </div>

              <div>
                <label className="mb-2 block font-sans text-sm font-medium text-mor-800">
                  Önemli eserleri
                </label>
                <div className="space-y-2">
                  {author.works.map((work, workIndex) => (
                    <div key={workIndex} className="flex gap-2">
                      <input
                        value={work}
                        onChange={(e) => updateWork(index, workIndex, e.target.value)}
                        className="input-field"
                        placeholder="Eser adı"
                      />
                      <button
                        type="button"
                        onClick={() => removeWork(index, workIndex)}
                        className="shrink-0 px-2 font-sans text-xs text-mor-500 hover:text-red-500"
                      >
                        Sil
                      </button>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => addWork(index)}
                  className="mt-2 font-sans text-xs text-mor hover:underline"
                >
                  + Eser ekle
                </button>
              </div>
            </div>
          </div>
        </PanelCard>
      ))}

      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={addAuthor} className="btn-secondary">
          + Yazar ekle
        </button>
        <button type="button" onClick={save} disabled={saving} className="btn-primary">
          {saving ? "Kaydediliyor..." : "Kaydet"}
        </button>
      </div>

      {message && (
        <p
          className={`font-sans text-sm ${message.type === "ok" ? "text-green-700" : "text-red-600"}`}
        >
          {message.text}
        </p>
      )}

      <p className="font-sans text-xs text-mor-500">
        İncelemedeki yazar adı ile profil adı aynıysa, yazar sayfasında kulüp incelemeleri otomatik
        listelenir.
      </p>
    </div>
  );
}
