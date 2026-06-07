import { PageHeader } from "@/components/PageHeader";
import { QuoteCard } from "@/components/QuoteCard";
import { getQuotes } from "@/lib/quotes";

export const metadata = {
  title: "Alıntılar",
};

export default function AlintilarPage() {
  const quotes = getQuotes();

  return (
    <div className="mx-auto max-w-6xl px-6 py-12 md:px-10 md:py-16">
      <PageHeader
        title="Alıntılar"
        description="Kitaplardan seçtiğimiz cümleler — kulübümüzün okuma yolculuğundan kesitler."
      />

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {quotes.map((quote) => (
          <QuoteCard key={quote.id} quote={quote} />
        ))}
      </div>
    </div>
  );
}
