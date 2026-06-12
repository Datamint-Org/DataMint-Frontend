export type DatasetCategory =
  | "weather"
  | "finance"
  | "health"
  | "energy"
  | "mobility"
  | "iot";

export interface Dataset {
  id: string;
  name: string;
  description: string;
  provider: string;
  category: DatasetCategory;
  priceXlm: number;
  sizeBytes: number;
  rows: number;
  tags: string[];
  updated: string;
}

export interface CategoryCount {
  category: DatasetCategory;
  count: number;
}
