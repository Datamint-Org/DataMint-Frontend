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

export type StarRating = 1 | 2 | 3 | 4 | 5;

export interface Review {
  id: string;
  datasetId: string;
  reviewerName: string;
  rating: StarRating;
  comment: string;
  createdAt: string;
}

export interface RatingSummary {
  average: number;
  count: number;
  distribution: Record<StarRating, number>;
}

export type ReviewSortOption = "newest" | "highest" | "lowest";
