const STAR_COUNT = 5;

export default function RatingStars({ rating }: { rating: number }) {
  const filled = Math.round(rating);
  return (
    <div className="flex items-center gap-0.5 text-amber-500">
      {Array.from({ length: STAR_COUNT }, (_, i) => (
        <span
          key={i}
          className={i < filled ? "" : "text-zinc-300 dark:text-zinc-700"}
        >
          ★
        </span>
      ))}
    </div>
  );
}
