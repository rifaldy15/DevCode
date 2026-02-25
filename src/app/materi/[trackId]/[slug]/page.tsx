import { notFound } from "next/navigation";
import { BreadcrumbMateri } from "@/components/materi/BreadcrumbMateri";
import { MateriNavigation } from "@/components/layout/MateriNavigation";
import { ProgressTracker } from "@/components/materi/ProgressTracker";
import { MATERI_INDEX } from "@/data/materiIndex";

export async function generateStaticParams() {
  const params: { trackId: string; slug: string }[] = [];

  MATERI_INDEX.forEach((track) => {
    track.items.forEach((item) => {
      params.push({
        trackId: track.id,
        slug: item.slug,
      });
    });
  });

  return params;
}

export default async function MateriContentPage({
  params,
}: {
  params: { trackId: string; slug: string };
}) {
  const { trackId, slug } = await params;

  try {
    // Dynamically import the content component
    const ContentComponent = (await import(`@/content/${trackId}/${slug}`))
      .default;

    return (
      <article className="prose prose-slate dark:prose-invert max-w-none prose-headings:font-heading prose-headings:tracking-tight prose-h1:text-4xl prose-h1:font-extrabold prose-h1:mb-8 prose-h2:text-2xl prose-h2:mt-12 prose-h2:mb-6 prose-p:text-slate-600 dark:prose-p:text-slate-300 prose-p:leading-loose prose-p:mb-6 prose-a:text-[#f96302] dark:prose-a:text-orange-400 prose-a:no-underline hover:prose-a:underline prose-li:text-slate-600 dark:prose-li:text-slate-300 prose-ul:my-6 prose-strong:text-slate-800 dark:prose-strong:text-slate-200">
        <ProgressTracker trackId={trackId} slug={slug} />
        <BreadcrumbMateri />
        <ContentComponent />
        <MateriNavigation />
      </article>
    );
  } catch (error) {
    // Provide a fallback UI if the content file isn't created yet
    return (
      <article className="prose prose-slate dark:prose-invert max-w-none">
        <BreadcrumbMateri />
        <div className="py-20 text-center">
          <h1 className="text-3xl font-bold font-heading mb-4 text-slate-900 dark:text-white">
            Materi Segera Hadir
          </h1>
          <p className="text-gray-500 dark:text-gray-400">
            Materi untuk bab ini sedang dalam tahap penyusunan.
          </p>
        </div>
        <MateriNavigation />
      </article>
    );
  }
}
