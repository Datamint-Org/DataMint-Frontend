import { RatingSummary, StarRating } from "@/lib/types";
import { formatRating, pluralize } from "@/lib/format";
import RatingStars from "./RatingStars";
import Stat from "./Stat";

const STAR_LEVELS: StarRating[] = [5, 4, 3, 2, 1];

export default function RatingSummaryCard({ summary }: { summary: RatingSummary }) {
  return (
    <div className="flex flex-col gap-6 rounded-lg border border-zinc-200 bg-white p-6 sm:flex-row sm:items-center dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex items-center gap-6">
        <div className="flex flex-col items-center gap-1">
          <span className="text-3xl font-bold text-zinc-900 dark:text-white">
            {formatRating(summary.average)}
          </span>
          <RatingStars rating={summary.average} />
        </div>
        <Stat label="Reviews" value={pluralize(summary.count, "review")} />
      </div>
      <div className="flex flex-1 flex-col gap-1.5">
        {STAR_LEVELS.map((star) => {
          const count = summary.distribution[star];
          const percentage = summary.count ? (count / summary.count) * 100 : 0;
          return (
            <div
              key={star}
              className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400"
            >
              <span className="w-10 shrink-0">{star} star</span>
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                <div
                  className="h-full rounded-full bg-amber-500"
                  style={{ width: `${percentage}%` }}
                />
              </div>
              <span className="w-6 shrink-0 text-right">{count}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
