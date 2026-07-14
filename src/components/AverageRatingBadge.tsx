import Badge from "./Badge";
import { formatRating } from "@/lib/format";

export default function AverageRatingBadge({
  average,
  count,
}: {
  average: number;
  count: number;
}) {
  if (count === 0) return null;

  return (
    <Badge className="bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300">
      ★ {formatRating(average)}
    </Badge>
  );
}
