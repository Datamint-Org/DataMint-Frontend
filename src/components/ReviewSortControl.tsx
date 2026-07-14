"use client";

import { ReviewSortOption } from "@/lib/types";

interface ReviewSortControlProps {
  selected: ReviewSortOption;
  onSelect: (option: ReviewSortOption) => void;
}

const OPTIONS: { value: ReviewSortOption; label: string }[] = [
  { value: "newest", label: "Newest" },
  { value: "highest", label: "Highest rated" },
  { value: "lowest", label: "Lowest rated" },
];

export default function ReviewSortControl({ selected, onSelect }: ReviewSortControlProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {OPTIONS.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => onSelect(option.value)}
          className={`rounded-full px-3 py-1 text-sm font-medium transition ${
            selected === option.value
              ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900"
              : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
