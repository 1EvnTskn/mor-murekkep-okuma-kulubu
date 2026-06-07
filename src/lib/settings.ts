import fs from "fs";
import path from "path";

export interface SiteSettings {
  heroTitle: string;
  heroSubtitle: string;
  footerTagline: string;
  instagramUrl: string;
  oneKUrl: string;
}

const SETTINGS_FILE = path.join(process.cwd(), "content", "settings", "site.json");

const defaults: SiteSettings = {
  heroTitle: "Mor Mürekkep Okuma Kulübü",
  heroSubtitle:
    "Her ay bir kitap, her hafta yeni bir sayfa. Mürekkep lekeleri gibi dağılan düşüncelerimizi paylaşıyoruz.",
  footerTagline: "Sayfalar arasında gezinen, kelimelerle beslenen bir topluluk.",
  instagramUrl: "",
  oneKUrl: "",
};

export function getSiteSettings(): SiteSettings {
  if (!fs.existsSync(SETTINGS_FILE)) return defaults;

  const raw = fs.readFileSync(SETTINGS_FILE, "utf8");
  const data = JSON.parse(raw);
  return {
    heroTitle: data.heroTitle ?? defaults.heroTitle,
    heroSubtitle: data.heroSubtitle ?? defaults.heroSubtitle,
    footerTagline: data.footerTagline ?? defaults.footerTagline,
    instagramUrl: data.instagramUrl ?? defaults.instagramUrl,
    oneKUrl: data.oneKUrl ?? defaults.oneKUrl,
  };
}
