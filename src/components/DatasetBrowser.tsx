"use client";

import { useState } from "react";
import SearchBar from "./SearchBar";
import DatasetGrid from "./DatasetGrid";
import { searchDatasets } from "@/lib/queries";

export default function DatasetBrowser() {
  const [query, setQuery] = useState("");
  const results = searchDatasets(query);

  return (
    <div className="flex flex-col gap-6">
      <SearchBar value={query} onChange={setQuery} />
      <DatasetGrid datasets={results} />
    </div>
  );
}
