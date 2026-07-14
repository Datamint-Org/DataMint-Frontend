import Link from "next/link";
import { Dataset } from "@/lib/types";
import { formatBytes, formatRows, truncate } from "@/lib/format";
import { ratingSummaryForDataset } from "@/lib/reviews";
import CategoryBadge from "./CategoryBadge";
import PriceTag from "./PriceTag";
import TagList from "./TagList";
import AverageRatingBadge from "./AverageRatingBadge";

export default function DatasetCard({ dataset }: { dataset: Dataset }) {
  const ratingSummary = ratingSummaryForDataset(dataset.id);

  return (
    <Link
      href={`/datasets/${dataset.id}`}
      className="flex flex-col gap-3 rounded-lg border border-zinc-200 bg-white p-5 transition hover:border-zinc-300 hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700"
    >
      <div className="flex items-center justify-between">
        <CategoryBadge category={dataset.category} />
        <div className="flex items-center gap-2">
          <AverageRatingBadge average={ratingSummary.average} count={ratingSummary.count} />
          <PriceTag priceXlm={dataset.priceXlm} />
        </div>
      </div>
      <div>
        <h3 className="text-base font-semibold text-zinc-900 dark:text-white">
          {dataset.name}
        </h3>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          {truncate(dataset.description, 110)}
        </p>
      </div>
      <TagList tags={dataset.tags} />
      <div className="mt-auto flex gap-4 text-xs text-zinc-500 dark:text-zinc-400">
        <span>{formatBytes(dataset.sizeBytes)}</span>
        <span>{formatRows(dataset.rows)}</span>
        <span>{dataset.provider}</span>
      </div>
    </Link>
  );
}
