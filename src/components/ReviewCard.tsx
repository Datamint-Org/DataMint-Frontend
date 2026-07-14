import { Review } from "@/lib/types";
import { formatRelativeDate } from "@/lib/format";
import RatingStars from "./RatingStars";

export default function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-zinc-900 dark:text-white">
          {review.reviewerName}
        </span>
        <span className="text-xs text-zinc-500 dark:text-zinc-400">
          {formatRelativeDate(review.createdAt)}
        </span>
      </div>
      <div className="mt-1">
        <RatingStars rating={review.rating} />
      </div>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{review.comment}</p>
    </div>
  );
}
