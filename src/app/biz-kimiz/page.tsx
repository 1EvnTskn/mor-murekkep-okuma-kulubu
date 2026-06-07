import { PageHeader } from "@/components/PageHeader";
import { Logo } from "@/components/Logo";
import { getBizKimizContent } from "@/lib/pages";

export const metadata = {
  title: "Biz Kimiz",
};

export default function BizKimizPage() {
  const content = getBizKimizContent();

  return (
    <div className="mx-auto max-w-3xl px-6 py-12 md:px-10 md:py-16">
      <PageHeader title="Biz Kimiz" align="center">
        <Logo size="md" className="mx-auto mt-6" />
      </PageHeader>

      <div className="prose prose-murekkep prose-lg max-w-none font-sans leading-[1.9] prose-headings:font-serif prose-p:text-mor-800/90">
        <p>{content.intro}</p>
        <p>{content.story}</p>
        <h2>{content.missionTitle}</h2>
        <p>{content.mission}</p>
        <h2>{content.joinTitle}</h2>
        <p>{content.join}</p>
      </div>
    </div>
  );
}
