import { Review, RatingSummary, ReviewSortOption, StarRating } from "./types";

/** Static review catalog used while the on-chain registry indexer is built. */
export const reviews: Review[] = [];

reviews.push({
  id: "global-weather-r1",
  datasetId: "global-weather",
  reviewerName: "Elena Marsh",
  rating: 5,
  comment:
    "Station coverage is incredible and the hourly cadence made our climate models far more accurate.",
  createdAt: "2025-04-02",
});

reviews.push({
  id: "global-weather-r2",
  datasetId: "global-weather",
  reviewerName: "Devon Cole",
  rating: 4,
  comment:
    "Great breadth of stations. Files are large, but the documentation made ingestion painless.",
  createdAt: "2025-05-14",
});

reviews.push({
  id: "fx-markets-r1",
  datasetId: "fx-markets",
  reviewerName: "Priya Raman",
  rating: 5,
  comment:
    "Sub-second precision across all 28 pairs made our backtests dramatically more realistic.",
  createdAt: "2025-03-22",
});

reviews.push({
  id: "fx-markets-r2",
  datasetId: "fx-markets",
  reviewerName: "Marcus Webb",
  rating: 3,
  comment:
    "Data quality is excellent but the sheer tick volume was a challenge to ingest without more compute.",
  createdAt: "2025-04-30",
});

reviews.push({
  id: "genomics-panel-r1",
  datasetId: "genomics-panel",
  reviewerName: "Dr. Naomi Ito",
  rating: 5,
  comment:
    "Anonymization is handled well and the cohort diversity is exactly what our study needed.",
  createdAt: "2025-04-10",
});

reviews.push({
  id: "genomics-panel-r2",
  datasetId: "genomics-panel",
  reviewerName: "Samuel Grant",
  rating: 4,
  comment:
    "Pricey, but the variant call quality easily justified the cost for our research budget.",
  createdAt: "2025-06-01",
});

reviews.push({
  id: "energy-grid-r1",
  datasetId: "energy-grid",
  reviewerName: "Lucas Ferreira",
  rating: 4,
  comment:
    "Minute-level granularity is great for demand modeling. Would love a few more substations.",
  createdAt: "2025-03-05",
});

reviews.push({
  id: "energy-grid-r2",
  datasetId: "energy-grid",
  reviewerName: "Ingrid Solberg",
  rating: 5,
  comment: "Substation coverage is impressive and the feed has been rock solid.",
  createdAt: "2025-05-20",
});

reviews.push({
  id: "urban-mobility-r1",
  datasetId: "urban-mobility",
  reviewerName: "Tariq Hassan",
  rating: 4,
  comment: "Traces are clean overall, though coverage thins out in some smaller cities.",
  createdAt: "2025-04-18",
});

reviews.push({
  id: "urban-mobility-r2",
  datasetId: "urban-mobility",
  reviewerName: "Chloe Bennett",
  rating: 5,
  comment: "Exactly what we needed for our transit planning simulations across 60 cities.",
  createdAt: "2025-06-09",
});

reviews.push({
  id: "iot-sensors-r1",
  datasetId: "iot-sensors",
  reviewerName: "Robert Klein",
  rating: 4,
  comment: "Vibration data is detailed enough to power a solid predictive maintenance model.",
  createdAt: "2025-03-28",
});

reviews.push({
  id: "iot-sensors-r2",
  datasetId: "iot-sensors",
  reviewerName: "Aiko Tanaka",
  rating: 3,
  comment: "Useful readings, but more equipment metadata would help us label failure modes.",
  createdAt: "2025-05-02",
});

reviews.push({
  id: "air-quality-r1",
  datasetId: "air-quality",
  reviewerName: "Fatima Noor",
  rating: 5,
  comment: "Node density is excellent for hyperlocal pollution analysis in dense neighborhoods.",
  createdAt: "2025-04-25",
});

reviews.push({
  id: "air-quality-r2",
  datasetId: "air-quality",
  reviewerName: "Greg Thompson",
  rating: 4,
  comment: "Hourly cadence is solid. A longer historical backfill would make this even better.",
  createdAt: "2025-06-15",
});

reviews.push({
  id: "credit-risk-r1",
  datasetId: "credit-risk",
  reviewerName: "Helen Draper",
  rating: 4,
  comment: "The privacy-preserving aggregation is handled thoughtfully and passed our compliance review.",
  createdAt: "2025-03-14",
});

reviews.push({
  id: "credit-risk-r2",
  datasetId: "credit-risk",
  reviewerName: "Victor Osei",
  rating: 5,
  comment: "Feature set is strong out of the box and cut weeks off our risk model development.",
  createdAt: "2025-05-27",
});

reviews.push({
  id: "clinical-trials-r1",
  datasetId: "clinical-trials",
  reviewerName: "Dr. Miriam Chen",
  rating: 5,
  comment:
    "Structured adverse event data saved our team months of manual cleaning across trial sites.",
  createdAt: "2025-04-08",
});

reviews.push({
  id: "clinical-trials-r2",
  datasetId: "clinical-trials",
  reviewerName: "Paul Adeyemi",
  rating: 4,
  comment: "Coverage across trials is comprehensive, though the field documentation could be clearer.",
  createdAt: "2025-06-03",
});

reviews.push({
  id: "solar-output-r1",
  datasetId: "solar-output",
  reviewerName: "Sofia Bianchi",
  rating: 5,
  comment: "Five-minute generation data is ideal for short-horizon forecasting models.",
  createdAt: "2025-04-12",
});

reviews.push({
  id: "solar-output-r2",
  datasetId: "solar-output",
  reviewerName: "Jamal Carter",
  rating: 4,
  comment: "Installation coverage is broad, with just a few regional gaps in rural areas.",
  createdAt: "2025-05-30",
});

reviews.push({
  id: "transit-ridership-r1",
  datasetId: "transit-ridership",
  reviewerName: "Anders Lindqvist",
  rating: 4,
  comment: "Route and stop level detail is genuinely useful for our service planning work.",
  createdAt: "2025-03-19",
});

reviews.push({
  id: "transit-ridership-r2",
  datasetId: "transit-ridership",
  reviewerName: "Rosa Delgado",
  rating: 5,
  comment: "Spanning 140 agencies made this perfect for benchmarking ridership recovery trends.",
  createdAt: "2025-06-11",
});

reviews.push({
  id: "smart-home-r1",
  datasetId: "smart-home",
  reviewerName: "Ben Whitfield",
  rating: 3,
  comment: "Solid opt-in telemetry, though the sample of connected homes was smaller than we hoped.",
  createdAt: "2025-04-22",
});

reviews.push({
  id: "smart-home-r2",
  datasetId: "smart-home",
  reviewerName: "Nadia Popescu",
  rating: 5,
  comment: "Occupancy signals are extremely clean and paired well with our energy models.",
  createdAt: "2025-06-18",
});

export function getReviewsForDataset(datasetId: string): Review[] {
  return reviews.filter((review) => review.datasetId === datasetId);
}

export function ratingSummaryForDataset(datasetId: string): RatingSummary {
  const items = getReviewsForDataset(datasetId);
  const distribution: Record<StarRating, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  items.forEach((review) => {
    distribution[review.rating] += 1;
  });
  const average = items.length
    ? items.reduce((sum, review) => sum + review.rating, 0) / items.length
    : 0;
  return { average, count: items.length, distribution };
}

export function sortReviews(items: Review[], by: ReviewSortOption): Review[] {
  const sorted = [...items];
  switch (by) {
    case "highest":
      return sorted.sort((a, b) => b.rating - a.rating);
    case "lowest":
      return sorted.sort((a, b) => a.rating - b.rating);
    case "newest":
    default:
      return sorted.sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      );
  }
}
