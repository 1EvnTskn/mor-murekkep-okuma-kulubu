import fs from "fs/promises";
import path from "path";

export const runtime = "nodejs";

const SETTINGS_FILE = path.join(process.cwd(), "content", "settings", "site.json");

export async function PUT(request: Request) {
  try {
    const data = await request.json();

    const payload = {
      heroTitle: data.heroTitle?.trim(),
      heroSubtitle: data.heroSubtitle?.trim(),
      footerTagline: data.footerTagline?.trim(),
      instagramUrl: data.instagramUrl?.trim() ?? "",
      oneKUrl: data.oneKUrl?.trim() ?? "",
    };

    await fs.mkdir(path.dirname(SETTINGS_FILE), { recursive: true });
    await fs.writeFile(SETTINGS_FILE, JSON.stringify(payload, null, 2), "utf8");

    return Response.json({ message: "Ayarlar kaydedildi." });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Bilinmeyen hata";
    return Response.json({ error: message }, { status: 500 });
  }
}
