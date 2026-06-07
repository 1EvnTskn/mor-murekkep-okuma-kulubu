"use client";

import { SocialIcons } from "@/components/SocialIcons";
import { PanelCard } from "./PanelCard";

interface SocialLinksEditorProps {
  instagramUrl: string;
  oneKUrl: string;
  onChange: (field: "instagramUrl" | "oneKUrl", value: string) => void;
}

export function SocialLinksEditor({
  instagramUrl,
  oneKUrl,
  onChange,
}: SocialLinksEditorProps) {
  const hasAny = Boolean(instagramUrl.trim() || oneKUrl.trim());

  return (
    <div className="space-y-5">
      <PanelCard className="space-y-5">
        <div>
          <h3 className="font-serif text-lg font-semibold text-mor-900">Footer sosyal bağlantılar</h3>
          <p className="mt-1 font-sans text-sm text-mor-600">
            Site altında görünen ikonlar. Adresi boş bırakırsan o ikon gizlenir.
          </p>
        </div>

        <SocialField
          label="Instagram"
          value={instagramUrl}
          onChange={(v) => onChange("instagramUrl", v)}
          placeholder="https://www.instagram.com/mmor.murekkep/"
          example="https://www.instagram.com/kullaniciadi/"
        />

        <SocialField
          label="1000Kitap"
          value={oneKUrl}
          onChange={(v) => onChange("oneKUrl", v)}
          placeholder="https://1000kitap.com/mormurekkepokuma"
          example="https://1000kitap.com/profiladi"
        />
      </PanelCard>

      <PanelCard>
        <p className="mb-3 font-sans text-xs font-semibold tracking-widest text-mor-500 uppercase">
          Önizleme
        </p>
        <div className="flex justify-center rounded-lg border border-lila/40 bg-white px-6 py-8">
          {hasAny ? (
            <SocialIcons instagramUrl={instagramUrl.trim()} oneKUrl={oneKUrl.trim()} />
          ) : (
            <p className="text-center font-sans text-sm text-mor-500">
              Henüz ikon yok — yukarıya link ekleyin.
            </p>
          )}
        </div>
        <p className="mt-3 font-sans text-xs text-mor-500">
          Kaydettikten sonra sitenin en altında bu şekilde görünür.
        </p>
      </PanelCard>
    </div>
  );
}

function SocialField({
  label,
  value,
  onChange,
  placeholder,
  example,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  example: string;
}) {
  const trimmed = value.trim();

  return (
    <div className="rounded-lg border border-lila/40 bg-krem/50 p-4">
      <label className="mb-2 block font-sans text-sm font-semibold text-mor-800">{label}</label>
      <input
        type="url"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="input-field"
      />
      <p className="mt-2 font-sans text-xs text-mor-500">Örnek: {example}</p>
      {trimmed && (
        <a
          href={trimmed}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-block font-sans text-sm font-medium text-mor hover:underline"
        >
          Bağlantıyı test et →
        </a>
      )}
    </div>
  );
}
