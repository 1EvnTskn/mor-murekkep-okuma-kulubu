import fs from "fs/promises";
import path from "path";

export const runtime = "nodejs";

const FILE = path.join(process.cwd(), "content", "pages", "biz-kimiz.json");

export async function PUT(request: Request) {
  try {
    const data = await request.json();

    await fs.mkdir(path.dirname(FILE), { recursive: true });
    await fs.writeFile(FILE, JSON.stringify(data, null, 2), "utf8");

    return Response.json({ message: "Sayfa kaydedildi." });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Bilinmeyen hata";
    return Response.json({ error: message }, { status: 500 });
  }
}
