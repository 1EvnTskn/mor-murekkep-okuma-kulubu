import { AuthorCard } from "@/components/AuthorCard";
import { PageHeader } from "@/components/PageHeader";
import { getAuthors } from "@/lib/authors";

export const metadata = {
  title: "Yazarlar",
};

export default function YazarlarPage() {
  const authors = getAuthors();

  return (
    <div className="mx-auto max-w-6xl px-6 py-12 md:px-10 md:py-16">
      <PageHeader
        title="Yazarlar"
        description="Kulübümüzün okuduğu eserlerin arkasındaki kalemler. Hayatları, önemli yapıtları ve bizim gözümüzden kısa notlar."
      />

      {authors.length === 0 ? (
        <p className="font-sans text-mor-600">Henüz yazar profili eklenmemiş.</p>
      ) : (
        <div className="grid gap-8 sm:grid-cols-2">
          {authors.map((author) => (
            <AuthorCard key={author.slug} author={author} />
          ))}
        </div>
      )}
    </div>
  );
}
