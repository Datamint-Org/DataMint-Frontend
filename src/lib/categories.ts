import { DatasetCategory } from "./types";

export const CATEGORIES: DatasetCategory[] = [
  "weather",
  "finance",
  "health",
  "energy",
  "mobility",
  "iot",
];

export const CATEGORY_LABELS: Record<DatasetCategory, string> = {
  weather: "Weather",
  finance: "Finance",
  health: "Health",
  energy: "Energy",
  mobility: "Mobility",
  iot: "IoT",
};
