import { BookReviewForm } from "@/components/BookReviewForm";
import { PanelHeader } from "@/components/panel/PanelHeader";
import { getPostBySlug } from "@/lib/mdx";
import Link from "next/link";
import { notFound } from "next/navigation";

interface EditPageProps {
  params: Promise<{ slug: string }>;
}

export default async function DuzenlePage({ params }: EditPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) notFound();

  return (
    <div>
      <Link href="/panel/incelemeler" className="font-sans text-sm text-mor hover:underline">
        ← İncelemelere dön
      </Link>

      <PanelHeader title="İncelemeyi Düzenle" description={post.title} />

      <BookReviewForm initial={post} />
    </div>
  );
}
