"use client";

import { useMemo, useState } from "react";
import { Dataset, DatasetCategory } from "@/lib/types";
import { searchDatasets, filterByCategory } from "@/lib/queries";
import { pluralize } from "@/lib/format";
import SearchBar from "./SearchBar";
import CategoryFilter from "./CategoryFilter";
import DatasetGrid from "./DatasetGrid";
import EmptyState from "./EmptyState";

export default function DatasetBrowser() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<DatasetCategory | "all">("all");

  const results: Dataset[] = useMemo(
    () => filterByCategory(searchDatasets(query), category),
    [query, category],
  );

  return (
    <div className="flex flex-col gap-6">
      <SearchBar value={query} onChange={setQuery} />
      <CategoryFilter selected={category} onSelect={setCategory} />
      <p className="text-sm text-zinc-500 dark:text-zinc-400">
        {pluralize(results.length, "dataset")}
      </p>
      {results.length > 0 ? (
        <DatasetGrid datasets={results} />
      ) : (
        <EmptyState message="No datasets match your search. Try a different term or category." />
      )}
    </div>
  );
}
