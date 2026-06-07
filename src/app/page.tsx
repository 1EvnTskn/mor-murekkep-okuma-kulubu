import { BookOfMonth } from "@/components/BookOfMonth";
import { Hero } from "@/components/Hero";
import { ReviewCard } from "@/components/ReviewCard";
import { SectionHeader } from "@/components/SectionHeader";
import { getBookOfMonth, getRecentPosts } from "@/lib/mdx";
import { getSiteSettings } from "@/lib/settings";

export default function HomePage() {
  const settings = getSiteSettings();
  const bookOfMonth = getBookOfMonth();
  const recentPosts = getRecentPosts(3);

  return (
    <>
      <Hero title={settings.heroTitle} subtitle={settings.heroSubtitle} />

      <div className="mx-auto max-w-6xl px-6 py-14 md:px-10 md:py-20">
        {bookOfMonth && (
          <section className="mb-20">
            <BookOfMonth post={bookOfMonth} />
          </section>
        )}

        <section>
          <SectionHeader title="Son İncelemeler" href="/incelemeler" />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {recentPosts.map((post) => (
              <ReviewCard key={post.slug} post={post} />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
