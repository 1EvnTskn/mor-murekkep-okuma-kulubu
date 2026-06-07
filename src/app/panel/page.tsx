import { PanelCard } from "@/components/panel/PanelCard";
import { PanelHeader } from "@/components/panel/PanelHeader";
import { getAuthors } from "@/lib/authors";
import { getAllPostsForPanel } from "@/lib/mdx";
import { getQuotes } from "@/lib/quotes";
import Link from "next/link";

export default function PanelDashboard() {
  const posts = getAllPostsForPanel();
  const quotes = getQuotes();
  const bookOfMonth = posts.find((p) => p.bookOfMonth);
  const publishedCount = posts.filter((p) => !p.draft).length;
  const authors = getAuthors();

  return (
    <div className="max-w-4xl">
      <PanelHeader
        title="Hoş geldiniz"
        description="Mor Mürekkep içeriklerini buradan yönetin. Yayınlanan her inceleme Okuduklarımız rafında otomatik görünür."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <StatCard label="İnceleme" value={posts.length} />
        <StatCard label="Kitap rafı" value={publishedCount} />
        <StatCard label="Yazar" value={authors.length} />
        <StatCard label="Alıntı" value={quotes.length} />
        <StatCard label="Ayın kitabı" value={bookOfMonth?.title ?? "—"} small />
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <PanelCard>
          <h2 className="font-serif text-lg font-semibold text-mor-900">Yeni inceleme ekle</h2>
          <p className="mt-2 font-sans text-sm text-mor-600">
            Kapak ve metni ekleyin; kaydettiğiniz inceleme sitede ve kitap rafında görünür.
          </p>
          <Link href="/panel/incelemeler/yeni" className="btn-primary mt-4 inline-block">
            İnceleme ekle
          </Link>
        </PanelCard>

        <PanelCard>
          <h2 className="font-serif text-lg font-semibold text-mor-900">Okuduklarımız rafı</h2>
          <p className="mt-2 font-sans text-sm text-mor-600">
            Ayrıca düzenlemenize gerek yok — yayınlanan incelemelerden otomatik oluşur.
          </p>
          <Link
            href="/okuduklarimiz"
            target="_blank"
            className="btn-secondary mt-4 inline-block"
          >
            Rafı önizle
          </Link>
        </PanelCard>

        <PanelCard>
          <h2 className="font-serif text-lg font-semibold text-mor-900">Yazar profilleri</h2>
          <p className="mt-2 font-sans text-sm text-mor-600">
            Fotoğraf, biyografi ve eser listelerini düzenleyin.
          </p>
          <Link href="/panel/yazarlar" className="btn-secondary mt-4 inline-block">
            Yazarlara git
          </Link>
        </PanelCard>

        <PanelCard>
          <h2 className="font-serif text-lg font-semibold text-mor-900">Alıntıları düzenle</h2>
          <p className="mt-2 font-sans text-sm text-mor-600">
            Kitaplardan seçtiğiniz cümleleri ekleyin veya silin.
          </p>
          <Link href="/panel/alintilar" className="btn-secondary mt-4 inline-block">
            Alıntılara git
          </Link>
        </PanelCard>
      </div>

      {posts.length > 0 && (
        <PanelCard className="mt-8">
          <h2 className="font-serif text-lg font-semibold text-mor-900">Son incelemeler</h2>
          <ul className="mt-4 divide-y divide-lila/30">
            {posts.slice(0, 5).map((post) => (
              <li key={post.slug} className="flex items-center justify-between py-3">
                <div>
                  <p className="font-sans text-sm font-medium text-mor-900">{post.title}</p>
                  <p className="font-sans text-xs text-mor-500">{post.bookAuthor}</p>
                </div>
                <Link
                  href={`/panel/incelemeler/${post.slug}/duzenle`}
                  className="font-sans text-xs text-mor hover:underline"
                >
                  Düzenle →
                </Link>
              </li>
            ))}
          </ul>
        </PanelCard>
      )}
    </div>
  );
}

function StatCard({ label, value, small }: { label: string; value: string | number; small?: boolean }) {
  return (
    <PanelCard>
      <p className="font-sans text-xs font-medium tracking-wide text-mor-500 uppercase">{label}</p>
      <p className={`mt-1 font-serif font-bold text-mor-900 ${small ? "text-base" : "text-2xl"}`}>
        {value}
      </p>
    </PanelCard>
  );
}
