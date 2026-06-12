import { notFound } from "next/navigation";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CategoryBadge from "@/components/CategoryBadge";
import { getDataset, allDatasets } from "@/lib/queries";

export function generateStaticParams() {
  return allDatasets().map((dataset) => ({ id: dataset.id }));
}

export default async function DatasetDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const dataset = getDataset(id);
  if (!dataset) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 dark:bg-zinc-950">
      <Header />
      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-12">
        <Link
          href="/datasets"
          className="text-sm text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
        >
          ← Back to marketplace
        </Link>
        <div className="mt-6 flex items-center gap-3">
          <CategoryBadge category={dataset.category} />
          <span className="text-sm text-zinc-500 dark:text-zinc-400">
            {dataset.provider}
          </span>
        </div>
        <h1 className="mt-3 text-3xl font-bold text-zinc-900 dark:text-white">
          {dataset.name}
        </h1>
        <p className="mt-3 text-zinc-600 dark:text-zinc-400">{dataset.description}</p>
      </main>
      <Footer />
    </div>
  );
}
