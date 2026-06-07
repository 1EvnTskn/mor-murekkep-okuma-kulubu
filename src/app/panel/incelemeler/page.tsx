import { PanelCard } from "@/components/panel/PanelCard";
import { PanelHeader } from "@/components/panel/PanelHeader";
import { getAllPostsForPanel } from "@/lib/mdx";
import Link from "next/link";

export default function IncelemelerPage() {
  const posts = getAllPostsForPanel();

  return (
    <div className="max-w-3xl">
      <PanelHeader
        title="Kitap İncelemeleri"
        description="Her yayınlanan inceleme, sitedeki Okuduklarımız kitap rafına otomatik eklenir. Taslaklar rafa dahil edilmez."
        action={
          <Link href="/panel/incelemeler/yeni" className="btn-primary">
            + Yeni ekle
          </Link>
        }
      />

      {posts.filter((p) => !p.draft).length > 0 && (
        <p className="-mt-4 mb-6 font-sans text-sm text-mor-500">
          <Link
            href="/okuduklarimiz"
            target="_blank"
            className="text-mor transition-colors hover:text-mor-700"
          >
            Kitap rafını sitede gör →
          </Link>
        </p>
      )}

      {posts.length === 0 ? (
        <PanelCard className="text-center">
          <p className="font-sans text-mor-600">Henüz inceleme yok.</p>
          <Link href="/panel/incelemeler/yeni" className="btn-primary mt-4 inline-block">
            İlk incelemeyi ekle
          </Link>
        </PanelCard>
      ) : (
        <div className="space-y-3">
          {posts.map((post) => (
            <PanelCard key={post.slug} className="flex items-center gap-4">
              {post.coverImage ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={post.coverImage} alt="" className="h-16 w-12 shrink-0 rounded object-cover" />
              ) : (
                <div className="flex h-16 w-12 shrink-0 items-center justify-center rounded bg-lila/30 text-lg">
                  📖
                </div>
              )}
              <div className="min-w-0 flex-1">
                <p className="truncate font-sans font-medium text-mor-900">{post.title}</p>
                <p className="font-sans text-sm text-mor-500">{post.bookAuthor}</p>
                <div className="mt-1 flex gap-2">
                  {post.bookOfMonth && (
                    <span className="rounded bg-mor/10 px-2 py-0.5 font-sans text-xs text-mor">
                      Ayın kitabı
                    </span>
                  )}
                  {post.draft && (
                    <span className="rounded bg-amber-100 px-2 py-0.5 font-sans text-xs text-amber-800">
                      Taslak
                    </span>
                  )}
                </div>
              </div>
              <div className="flex shrink-0 flex-col items-end gap-1 sm:flex-row sm:items-center sm:gap-3">
                <Link
                  href={`/panel/incelemeler/${post.slug}/duzenle`}
                  className="btn-secondary !px-3 !py-1.5 text-xs"
                >
                  Düzenle
                </Link>
                <Link
                  href={`/blog/${post.slug}`}
                  target="_blank"
                  className="font-sans text-xs text-mor-500 hover:text-mor hover:underline"
                >
                  Sitede gör
                </Link>
              </div>
            </PanelCard>
          ))}
        </div>
      )}
    </div>
  );
}
