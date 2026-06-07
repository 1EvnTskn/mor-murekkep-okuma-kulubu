import { BookReviewForm } from "@/components/BookReviewForm";
import { PanelHeader } from "@/components/panel/PanelHeader";

export default function YeniIncelemePage() {
  return (
    <div>
      <PanelHeader
        title="Yeni İnceleme"
        description="Adım adım: kapak seç → bilgileri doldur → kaydet."
      />
      <BookReviewForm />
    </div>
  );
}
