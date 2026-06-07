import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { ReviewCard } from "@/components/ReviewCard";
import { getAllPosts } from "@/lib/mdx";

export const metadata = {
  title: "Kitap İncelemeleri",
};

export default function IncelemelerPage() {
  const posts = getAllPosts();

  return (
    <div className="mx-auto max-w-6xl px-6 py-12 md:px-10 md:py-16">
      <PageHeader
        title="Kitap İncelemeleri"
        description="Kulübümüzün okuduğu kitaplara dair düşünceler, notlar ve derinlemesine incelemeler."
      />

      <p className="-mt-6 mb-10 font-sans text-sm text-mor-500">
        <Link href="/okuduklarimiz" className="text-mor transition-colors hover:text-mor-700">
          Kitap rafını gör →
        </Link>
      </p>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <ReviewCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}
