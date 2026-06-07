import { mkdir, writeFile } from "fs/promises";
import path from "path";

export const runtime = "nodejs";

const ALLOWED_EXT = ["jpg", "jpeg", "png", "webp", "gif", "svg"];
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/svg+xml"];
const MAX_SIZE = 10 * 1024 * 1024; // 10 MB

function getExtension(file: File): string {
  const fromName = file.name.split(".").pop()?.toLowerCase();
  if (fromName && ALLOWED_EXT.includes(fromName)) return fromName === "jpeg" ? "jpg" : fromName;

  const map: Record<string, string> = {
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp",
    "image/gif": "gif",
    "image/svg+xml": "svg",
  };
  return map[file.type] || "jpg";
}

function isAllowed(file: File): boolean {
  const ext = file.name.split(".").pop()?.toLowerCase();
  if (ext && ALLOWED_EXT.includes(ext)) return true;
  if (file.type && ALLOWED_TYPES.includes(file.type)) return true;
  return false;
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!file || typeof file === "string") {
      return Response.json({ error: "Dosya seçilmedi." }, { status: 400 });
    }

    const uploadFile = file as File;

    if (!isAllowed(uploadFile)) {
      return Response.json(
        { error: "Sadece JPG, PNG, WebP, GIF veya SVG yükleyebilirsiniz." },
        { status: 400 },
      );
    }

    if (uploadFile.size > MAX_SIZE) {
      return Response.json({ error: "Dosya en fazla 10 MB olabilir." }, { status: 400 });
    }

    if (uploadFile.size === 0) {
      return Response.json({ error: "Dosya boş görünüyor." }, { status: 400 });
    }

    const ext = getExtension(uploadFile);
    const safeName = `kapak-${Date.now()}.${ext}`;
    const uploadDir = path.join(process.cwd(), "public", "uploads");

    await mkdir(uploadDir, { recursive: true });

    const bytes = await uploadFile.arrayBuffer();
    await writeFile(path.join(uploadDir, safeName), Buffer.from(bytes));

    const url = `/uploads/${safeName}`;
    return Response.json({ url, message: "Görsel yüklendi!" });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Bilinmeyen hata";
    console.error("Upload error:", message);
    return Response.json(
      { error: `Yükleme hatası: ${message}` },
      { status: 500 },
    );
  }
}
