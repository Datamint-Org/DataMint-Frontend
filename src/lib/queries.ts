import { datasets } from "./datasets";
import { Dataset, DatasetCategory, CategoryCount } from "./types";
import { CATEGORIES } from "./categories";

export function allDatasets(): Dataset[] {
  return datasets;
}

export function getDataset(id: string): Dataset | undefined {
  return datasets.find((dataset) => dataset.id === id);
}
