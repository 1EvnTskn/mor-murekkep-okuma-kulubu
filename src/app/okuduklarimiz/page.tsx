import Link from "next/link";
import { BookShelfCard } from "@/components/BookShelfCard";
import { PageHeader } from "@/components/PageHeader";
import { getReviewedBooks } from "@/lib/books";

export const metadata = {
  title: "Okuduklarımız",
};

export default function OkuduklarimizPage() {
  const books = getReviewedBooks();
  const count = books.length;

  return (
    <div className="mx-auto max-w-6xl px-6 py-12 md:px-10 md:py-16">
      <PageHeader
        title="Okuduklarımız"
        description="Kulübümüzün bugüne kadar okuduğu kitaplar. Her kapak, bir incelemeye ve okuma yolculuğumuzun bir parçasına açılır."
      />

      {count > 0 && (
        <p className="-mt-6 mb-10 font-sans text-sm text-mor-500">
          {count} kitap
          <span className="mx-2 text-lila">·</span>
          <Link href="/incelemeler" className="text-mor transition-colors hover:text-mor-700">
            Tüm incelemeler
          </Link>
        </p>
      )}

      {count === 0 ? (
        <p className="font-sans text-mor-600">Henüz yayınlanmış inceleme yok.</p>
      ) : (
        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {books.map((book) => (
            <BookShelfCard key={book.slug} book={book} />
          ))}
        </div>
      )}
    </div>
  );
}
