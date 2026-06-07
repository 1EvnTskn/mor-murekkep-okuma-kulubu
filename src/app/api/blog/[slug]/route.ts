import fs from "fs";
import path from "path";
import { getPostBySlug } from "@/lib/mdx";
import {
  type BlogPayload,
  CONTENT_DIR,
  clearOtherBooksOfMonth,
  writeBlogFile,
} from "@/lib/blog-write";

export const runtime = "nodejs";

interface RouteParams {
  params: Promise<{ slug: string }>;
}

export async function GET(_request: Request, { params }: RouteParams) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return Response.json({ error: "İnceleme bulunamadı." }, { status: 404 });
  }

  return Response.json(post);
}

export async function PUT(request: Request, { params }: RouteParams) {
  try {
    const { slug } = await params;
    const filePath = path.join(CONTENT_DIR, `${slug}.mdx`);

    if (!fs.existsSync(filePath)) {
      return Response.json({ error: "İnceleme bulunamadı." }, { status: 404 });
    }

    const data = (await request.json()) as BlogPayload;

    if (!data.title?.trim() || !data.bookAuthor?.trim() || !data.body?.trim()) {
      return Response.json(
        { error: "Kitap adı, yazar ve inceleme metni zorunludur." },
        { status: 400 },
      );
    }

    if (data.bookOfMonth) {
      clearOtherBooksOfMonth(slug);
    }

    writeBlogFile(slug, data);

    return Response.json({
      slug,
      message: "İnceleme güncellendi!",
      url: `/blog/${slug}`,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Bilinmeyen hata";
    return Response.json({ error: `Güncelleme hatası: ${message}` }, { status: 500 });
  }
}

export async function DELETE(_request: Request, { params }: RouteParams) {
  try {
    const { slug } = await params;
    const filePath = path.join(CONTENT_DIR, `${slug}.mdx`);

    if (!fs.existsSync(filePath)) {
      return Response.json({ error: "İnceleme bulunamadı." }, { status: 404 });
    }

    await fs.promises.unlink(filePath);

    return Response.json({ message: "İnceleme silindi." });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Bilinmeyen hata";
    return Response.json({ error: `Silme hatası: ${message}` }, { status: 500 });
  }
}
