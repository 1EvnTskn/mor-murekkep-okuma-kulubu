import fs from "fs";
import path from "path";

export interface BizKimizContent {
  intro: string;
  story: string;
  missionTitle: string;
  mission: string;
  joinTitle: string;
  join: string;
}

const BIZ_KIMIZ_FILE = path.join(process.cwd(), "content", "pages", "biz-kimiz.json");

const defaults: BizKimizContent = {
  intro:
    "Mor Mürekkep Okuma Kulübü, kitap severlerin bir araya gelerek okudukları eserleri tartıştığı, alıntılar paylaştığı ve okuma deneyimini zenginleştirdiği bir topluluktur.",
  story:
    "Adımızı, her sayfada bıraktığımız izlerden alıyoruz — tıpkı logomuzdaki mor mürekkep lekesi gibi. Her ay bir kitap seçiyor, birlikte okuyor ve düşüncelerimizi paylaşıyoruz.",
  missionTitle: "Misyonumuz",
  mission:
    "Okumayı yalnız bir aktivite olmaktan çıkarıp paylaşılan bir deneyime dönüştürmek. Farklı türlerden eserler keşfetmek, derinlemesine tartışmak ve kelimelerin gücüne inanmak.",
  joinTitle: "Bize Katılın",
  join:
    "Yeni üyelerimizi her zaman memnuniyetle karşılıyoruz. İncelemelerimizi okuyun, alıntılarımızdan ilham alın ve bir sonraki toplantımızda siz de aramızda olun.",
};

export function getBizKimizContent(): BizKimizContent {
  if (!fs.existsSync(BIZ_KIMIZ_FILE)) return defaults;

  const raw = fs.readFileSync(BIZ_KIMIZ_FILE, "utf8");
  return { ...defaults, ...JSON.parse(raw) };
}
