import { Dataset } from "./types";

/** Static catalog used while the on-chain registry indexer is built. */
export const datasets: Dataset[] = [];

datasets.push({
  id: "global-weather",
  name: "Global Weather Observations",
  description:
    "Hourly surface weather readings from 40,000 stations across every continent.",
  provider: "NOAA Open Data",
  category: "weather",
  priceXlm: 120,
  sizeBytes: 4_800_000_000,
  rows: 9_200_000,
  tags: ["weather", "climate", "timeseries"],
  updated: "2025-01-04",
});
