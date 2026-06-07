import fs from "fs/promises";
import path from "path";

export const runtime = "nodejs";

const QUOTES_FILE = path.join(process.cwd(), "content", "quotes", "quotes.json");

export async function PUT(request: Request) {
  try {
    const { quotes } = await request.json();

    if (!Array.isArray(quotes) || quotes.length === 0) {
      return Response.json({ error: "En az bir alıntı gerekli." }, { status: 400 });
    }

    await fs.mkdir(path.dirname(QUOTES_FILE), { recursive: true });
    await fs.writeFile(QUOTES_FILE, JSON.stringify({ quotes }, null, 2), "utf8");

    return Response.json({ message: "Alıntılar kaydedildi." });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Bilinmeyen hata";
    return Response.json({ error: message }, { status: 500 });
  }
}
