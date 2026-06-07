"use client";

import { useState } from "react";
import type { BizKimizContent } from "@/lib/pages";
import type { SiteSettings } from "@/lib/settings";
import { PanelCard } from "./PanelCard";
import { SocialLinksEditor } from "./SocialLinksEditor";

type Tab = "site" | "sosyal" | "biz-kimiz";

export function SettingsEditor({
  settings,
  bizKimiz,
}: {
  settings: SiteSettings;
  bizKimiz: BizKimizContent;
}) {
  const [tab, setTab] = useState<Tab>("site");
  const [site, setSite] = useState(settings);
  const [page, setPage] = useState(bizKimiz);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  async function save() {
    setSaving(true);
    setMessage(null);
    try {
      const endpoint = tab === "biz-kimiz" ? "/api/pages/biz-kimiz" : "/api/settings";
      const body = tab === "biz-kimiz" ? page : site;
      const res = await fetch(endpoint, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setMessage({ type: "ok", text: "Kaydedildi." });
    } catch (e) {
      setMessage({ type: "err", text: e instanceof Error ? e.message : "Kayıt başarısız." });
    } finally {
      setSaving(false);
    }
  }

  const tabs: { id: Tab; label: string }[] = [
    { id: "site", label: "Ana Sayfa" },
    { id: "sosyal", label: "Sosyal Medya" },
    { id: "biz-kimiz", label: "Biz Kimiz" },
  ];

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2 border-b border-lila/40">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`border-b-2 px-4 py-2 font-sans text-sm transition-colors ${
              tab === t.id
                ? "border-mor font-medium text-mor"
                : "border-transparent text-mor-600 hover:text-mor"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "site" && (
        <PanelCard className="space-y-4">
          <Field label="Ana sayfa başlığı" value={site.heroTitle} onChange={(v) => setSite({ ...site, heroTitle: v })} />
          <Field label="Ana sayfa alt yazısı" value={site.heroSubtitle} onChange={(v) => setSite({ ...site, heroSubtitle: v })} multiline />
          <Field label="Footer açıklaması" value={site.footerTagline} onChange={(v) => setSite({ ...site, footerTagline: v })} />
        </PanelCard>
      )}

      {tab === "sosyal" && (
        <SocialLinksEditor
          instagramUrl={site.instagramUrl}
          oneKUrl={site.oneKUrl}
          onChange={(field, value) => setSite({ ...site, [field]: value })}
        />
      )}

      {tab === "biz-kimiz" && (
        <PanelCard className="space-y-4">
          <Field label="Giriş" value={page.intro} onChange={(v) => setPage({ ...page, intro: v })} multiline />
          <Field label="Hikâye" value={page.story} onChange={(v) => setPage({ ...page, story: v })} multiline />
          <Field label="Misyon başlığı" value={page.missionTitle} onChange={(v) => setPage({ ...page, missionTitle: v })} />
          <Field label="Misyon metni" value={page.mission} onChange={(v) => setPage({ ...page, mission: v })} multiline />
          <Field label="Katılım başlığı" value={page.joinTitle} onChange={(v) => setPage({ ...page, joinTitle: v })} />
          <Field label="Katılım metni" value={page.join} onChange={(v) => setPage({ ...page, join: v })} multiline />
        </PanelCard>
      )}

      {message && (
        <p className={`mt-4 font-sans text-sm ${message.type === "ok" ? "text-green-700" : "text-red-600"}`}>
          {message.text}
        </p>
      )}

      <button type="button" onClick={save} disabled={saving} className="btn-primary mt-6">
        {saving ? "Kaydediliyor..." : "Kaydet"}
      </button>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  multiline,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  multiline?: boolean;
}) {
  return (
    <div>
      <label className="mb-1 block font-sans text-sm font-medium text-mor-800">{label}</label>
      {multiline ? (
        <textarea value={value} onChange={(e) => onChange(e.target.value)} rows={3} className="input-field" />
      ) : (
        <input value={value} onChange={(e) => onChange(e.target.value)} className="input-field" />
      )}
    </div>
  );
}
