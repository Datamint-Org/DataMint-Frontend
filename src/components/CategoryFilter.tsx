"use client";

import { DatasetCategory } from "@/lib/types";
import { CATEGORIES, CATEGORY_LABELS } from "@/lib/categories";

interface CategoryFilterProps {
  selected: DatasetCategory | "all";
  onSelect: (category: DatasetCategory | "all") => void;
}

export default function CategoryFilter({ selected, onSelect }: CategoryFilterProps) {
  const options: (DatasetCategory | "all")[] = ["all", ...CATEGORIES];
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => onSelect(option)}
          className={`rounded-full px-3 py-1 text-sm font-medium transition ${
            selected === option
              ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900"
              : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
          }`}
        >
          {option === "all" ? "All" : CATEGORY_LABELS[option]}
        </button>
      ))}
    </div>
  );
}
