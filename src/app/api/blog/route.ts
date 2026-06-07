import fs from "fs";
import path from "path";
import { slugify } from "@/lib/slugify";
import { type BlogPayload, CONTENT_DIR, clearOtherBooksOfMonth, writeBlogFile } from "@/lib/blog-write";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const data = (await request.json()) as BlogPayload;

    if (!data.title?.trim() || !data.bookAuthor?.trim() || !data.body?.trim()) {
      return Response.json(
        { error: "Kitap adı, yazar ve inceleme metni zorunludur." },
        { status: 400 },
      );
    }

    const slug = slugify(data.title);
    if (!slug) {
      return Response.json({ error: "Geçerli bir kitap adı girin." }, { status: 400 });
    }

    await fs.promises.mkdir(CONTENT_DIR, { recursive: true });

    if (fs.existsSync(path.join(CONTENT_DIR, `${slug}.mdx`))) {
      return Response.json(
        { error: "Bu kitap için inceleme zaten var. Listeden düzenleyin." },
        { status: 409 },
      );
    }

    if (data.bookOfMonth) {
      clearOtherBooksOfMonth();
    }

    writeBlogFile(slug, data);

    return Response.json({
      slug,
      message: "İnceleme kaydedildi!",
      url: `/blog/${slug}`,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Bilinmeyen hata";
    return Response.json({ error: `Kayıt hatası: ${message}` }, { status: 500 });
  }
}
