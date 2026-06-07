import { PanelHeader } from "@/components/panel/PanelHeader";
import { QuotesEditor } from "@/components/panel/QuotesEditor";
import { getQuotes } from "@/lib/quotes";

export default function AlintilarPanelPage() {
  const quotes = getQuotes();

  return (
    <div className="max-w-2xl">
      <PanelHeader
        title="Alıntılar"
        description="Sitedeki alıntı galerisini buradan düzenleyin."
      />
      <QuotesEditor initialQuotes={quotes} />
    </div>
  );
}
