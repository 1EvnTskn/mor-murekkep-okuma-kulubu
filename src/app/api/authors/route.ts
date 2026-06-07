import fs from "fs/promises";
import path from "path";
import { slugify } from "@/lib/slugify";
import type { Author } from "@/lib/types";

export const runtime = "nodejs";

const AUTHORS_FILE = path.join(process.cwd(), "content", "authors", "authors.json");

function validateAuthors(authors: unknown): Author[] {
  if (!Array.isArray(authors)) {
    throw new Error("Yazar listesi geçersiz.");
  }

  const slugs = new Set<string>();

  return authors.map((item, index) => {
    if (!item || typeof item !== "object") {
      throw new Error(`Yazar ${index + 1} geçersiz.`);
    }

    const raw = item as Partial<Author>;
    const name = raw.name?.trim();
    const bio = raw.bio?.trim();
    const slug = (raw.slug?.trim() || (name ? slugify(name) : "")).toLowerCase();

    if (!name) throw new Error(`Yazar ${index + 1}: ad zorunludur.`);
    if (!slug) throw new Error(`Yazar ${index + 1}: slug zorunludur.`);
    if (!bio) throw new Error(`${name}: biyografi zorunludur.`);
    if (slugs.has(slug)) throw new Error(`"${slug}" slug'ı tekrar ediyor.`);
    slugs.add(slug);

    const works = Array.isArray(raw.works)
      ? raw.works.map((work) => String(work).trim()).filter(Boolean)
      : [];

    return {
      slug,
      name,
      photo: raw.photo?.trim() || undefined,
      birthYear: raw.birthYear?.trim() || undefined,
      deathYear: raw.deathYear?.trim() || undefined,
      nationality: raw.nationality?.trim() || undefined,
      bio,
      works,
    };
  });
}

export async function PUT(request: Request) {
  try {
    const { authors } = await request.json();
    const validated = validateAuthors(authors);

    await fs.mkdir(path.dirname(AUTHORS_FILE), { recursive: true });
    await fs.writeFile(AUTHORS_FILE, JSON.stringify({ authors: validated }, null, 2), "utf8");

    return Response.json({ message: "Yazarlar kaydedildi." });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Bilinmeyen hata";
    return Response.json({ error: message }, { status: 400 });
  }
}
