import Badge from "./Badge";
import { DatasetCategory } from "@/lib/types";
import { CATEGORY_LABELS } from "@/lib/categories";

const STYLES: Record<DatasetCategory, string> = {
  weather: "bg-sky-100 text-sky-800 dark:bg-sky-900/40 dark:text-sky-300",
  finance: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300",
  health: "bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300",
  energy: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300",
  mobility: "bg-violet-100 text-violet-800 dark:bg-violet-900/40 dark:text-violet-300",
  iot: "bg-teal-100 text-teal-800 dark:bg-teal-900/40 dark:text-teal-300",
};

export default function CategoryBadge({ category }: { category: DatasetCategory }) {
  return <Badge className={STYLES[category]}>{CATEGORY_LABELS[category]}</Badge>;
}
