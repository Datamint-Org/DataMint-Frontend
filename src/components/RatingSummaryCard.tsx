import { RatingSummary } from "@/lib/types";
import { formatRating, pluralize } from "@/lib/format";
import RatingStars from "./RatingStars";
import Stat from "./Stat";

export default function RatingSummaryCard({ summary }: { summary: RatingSummary }) {
  return (
    <div className="flex items-center gap-6 rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex flex-col items-center gap-1">
        <span className="text-3xl font-bold text-zinc-900 dark:text-white">
          {formatRating(summary.average)}
        </span>
        <RatingStars rating={summary.average} />
      </div>
      <Stat label="Reviews" value={pluralize(summary.count, "review")} />
    </div>
  );
}
