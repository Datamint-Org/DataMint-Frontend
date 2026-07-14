import { formatRating } from "@/lib/format";

const STAR_COUNT = 5;
const STARS = "★".repeat(STAR_COUNT);

export default function RatingStars({ rating }: { rating: number }) {
  const clamped = Math.max(0, Math.min(STAR_COUNT, rating));
  const quantized = Math.round(clamped * 2) / 2;
  const percentage = (quantized / STAR_COUNT) * 100;

  return (
    <div
      className="relative inline-flex text-zinc-300 dark:text-zinc-700"
      role="img"
      aria-label={`${formatRating(clamped)} out of ${STAR_COUNT} stars`}
    >
      <span aria-hidden="true">{STARS}</span>
      <span
        aria-hidden="true"
        className="absolute inset-0 overflow-hidden text-amber-500"
        style={{ width: `${percentage}%` }}
      >
        {STARS}
      </span>
    </div>
  );
}
