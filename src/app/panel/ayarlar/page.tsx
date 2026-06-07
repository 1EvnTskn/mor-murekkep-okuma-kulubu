import { PanelHeader } from "@/components/panel/PanelHeader";
import { SettingsEditor } from "@/components/panel/SettingsEditor";
import { getBizKimizContent } from "@/lib/pages";
import { getSiteSettings } from "@/lib/settings";

export default function AyarlarPage() {
  const settings = getSiteSettings();
  const bizKimiz = getBizKimizContent();

  return (
    <div className="max-w-2xl">
      <PanelHeader
        title="Site Ayarları"
        description="Ana sayfa, sosyal medya bağlantıları ve Biz Kimiz sayfasını düzenleyin."
      />
      <SettingsEditor settings={settings} bizKimiz={bizKimiz} />
    </div>
  );
}
