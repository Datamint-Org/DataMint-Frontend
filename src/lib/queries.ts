import { datasets } from "./datasets";
import { Dataset, DatasetCategory, CategoryCount } from "./types";
import { CATEGORIES } from "./categories";

export function allDatasets(): Dataset[] {
  return datasets;
}

export function getDataset(id: string): Dataset | undefined {
  return datasets.find((dataset) => dataset.id === id);
}

export function searchDatasets(query: string): Dataset[] {
  const q = query.trim().toLowerCase();
  if (!q) return datasets;
  return datasets.filter(
    (dataset) =>
      dataset.name.toLowerCase().includes(q) ||
      dataset.description.toLowerCase().includes(q) ||
      dataset.tags.some((tag) => tag.toLowerCase().includes(q)),
  );
}

export function filterByCategory(
  items: Dataset[],
  category: DatasetCategory | "all",
): Dataset[] {
  if (category === "all") return items;
  return items.filter((dataset) => dataset.category === category);
}

export function countByCategory(): CategoryCount[] {
  return CATEGORIES.map((category) => ({
    category,
    count: datasets.filter((dataset) => dataset.category === category).length,
  }));
}

export function featuredDatasets(limit: number): Dataset[] {
  return [...datasets].sort((a, b) => b.priceXlm - a.priceXlm).slice(0, limit);
}
