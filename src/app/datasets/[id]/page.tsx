import { notFound } from "next/navigation";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CategoryBadge from "@/components/CategoryBadge";
import TagList from "@/components/TagList";
import Stat from "@/components/Stat";
import RatingSummaryCard from "@/components/RatingSummaryCard";
import ReviewList from "@/components/ReviewList";
import { getDataset, allDatasets } from "@/lib/queries";
import { ratingSummaryForDataset, getReviewsForDataset } from "@/lib/reviews";
import { formatXlm, formatBytes, formatRows, formatDate } from "@/lib/format";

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

  const ratingSummary = ratingSummaryForDataset(dataset.id);
  const reviews = getReviewsForDataset(dataset.id);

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
        <div className="mt-8 grid grid-cols-2 gap-6 rounded-lg border border-zinc-200 bg-white p-6 sm:grid-cols-4 dark:border-zinc-800 dark:bg-zinc-900">
          <Stat label="Price" value={formatXlm(dataset.priceXlm)} />
          <Stat label="Size" value={formatBytes(dataset.sizeBytes)} />
          <Stat label="Records" value={formatRows(dataset.rows)} />
          <Stat label="Updated" value={formatDate(dataset.updated)} />
        </div>
        <div className="mt-6">
          <h2 className="text-sm font-semibold text-zinc-900 dark:text-white">Tags</h2>
          <div className="mt-2">
            <TagList tags={dataset.tags} />
          </div>
        </div>
        <div className="mt-8">
          <h2 className="text-sm font-semibold text-zinc-900 dark:text-white">Ratings</h2>
          <div className="mt-2">
            <RatingSummaryCard summary={ratingSummary} />
          </div>
        </div>
        <div className="mt-8">
          <h2 className="text-sm font-semibold text-zinc-900 dark:text-white">Reviews</h2>
          <div className="mt-2">
            <ReviewList reviews={reviews} />
          </div>
        </div>
        <button
          type="button"
          className="mt-8 rounded-full bg-zinc-900 px-6 py-3 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          License this dataset
        </button>
      </main>
      <Footer />
    </div>
  );
}
