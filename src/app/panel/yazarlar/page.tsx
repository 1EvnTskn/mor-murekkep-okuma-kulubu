import Link from "next/link";
import { AuthorsEditor } from "@/components/panel/AuthorsEditor";
import { PanelHeader } from "@/components/panel/PanelHeader";
import { getAuthors } from "@/lib/authors";

export default function YazarlarPanelPage() {
  const authors = getAuthors();

  return (
    <div className="max-w-3xl">
      <PanelHeader
        title="Yazarlar"
        description="Yazar fotoğrafları, biyografileri ve eser listelerini buradan düzenleyin."
      />

      {authors.length > 0 && (
        <p className="-mt-4 mb-6 font-sans text-sm text-mor-500">
          <Link
            href="/yazarlar"
            target="_blank"
            className="text-mor transition-colors hover:text-mor-700"
          >
            Yazarlar sayfasını önizle →
          </Link>
        </p>
      )}

      <AuthorsEditor initialAuthors={authors} />
    </div>
  );
}
