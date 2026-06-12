import { datasets } from "./datasets";
import { Dataset, DatasetCategory, CategoryCount } from "./types";
import { CATEGORIES } from "./categories";

export function allDatasets(): Dataset[] {
  return datasets;
}
