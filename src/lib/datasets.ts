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

datasets.push({
  id: "fx-markets",
  name: "FX Tick Data",
  description:
    "Sub-second foreign exchange tick prices for 28 major currency pairs.",
  provider: "QuantFeed",
  category: "finance",
  priceXlm: 540,
  sizeBytes: 12_300_000_000,
  rows: 412_000_000,
  tags: ["finance", "forex", "ticks"],
  updated: "2025-01-11",
});

datasets.push({
  id: "genomics-panel",
  name: "Population Genomics Panel",
  description:
    "Anonymized variant calls across a 50,000 person reference cohort.",
  provider: "BioCore",
  category: "health",
  priceXlm: 980,
  sizeBytes: 88_000_000_000,
  rows: 1_900_000,
  tags: ["health", "genomics", "research"],
  updated: "2025-01-18",
});

datasets.push({
  id: "energy-grid",
  name: "Smart Grid Load Curves",
  description:
    "Minute-level electricity demand from 1,200 distribution substations.",
  provider: "GridCo",
  category: "energy",
  priceXlm: 310,
  sizeBytes: 6_100_000_000,
  rows: 54_000_000,
  tags: ["energy", "grid", "demand"],
  updated: "2025-01-25",
});

datasets.push({
  id: "urban-mobility",
  name: "Urban Mobility Traces",
  description:
    "GPS mobility traces from shared mobility fleets across 60 cities.",
  provider: "Mobilix",
  category: "mobility",
  priceXlm: 220,
  sizeBytes: 9_700_000_000,
  rows: 130_000_000,
  tags: ["mobility", "gps", "cities"],
  updated: "2025-02-02",
});

datasets.push({
  id: "iot-sensors",
  name: "Industrial IoT Sensor Stream",
  description:
    "Vibration and temperature telemetry from factory floor equipment.",
  provider: "SensorHub",
  category: "iot",
  priceXlm: 175,
  sizeBytes: 3_400_000_000,
  rows: 76_000_000,
  tags: ["iot", "sensors", "industrial"],
  updated: "2025-02-09",
});

datasets.push({
  id: "air-quality",
  name: "Urban Air Quality Index",
  description:
    "Hourly particulate and ozone readings from 8,000 city monitoring nodes.",
  provider: "AeroSense",
  category: "weather",
  priceXlm: 95,
  sizeBytes: 2_100_000_000,
  rows: 61_000_000,
  tags: ["air", "pollution", "health"],
  updated: "2025-02-15",
});

datasets.push({
  id: "credit-risk",
  name: "Consumer Credit Risk Signals",
  description:
    "Aggregated, privacy-preserving credit risk features for 4M accounts.",
  provider: "LedgerIQ",
  category: "finance",
  priceXlm: 760,
  sizeBytes: 5_500_000_000,
  rows: 4_000_000,
  tags: ["finance", "credit", "risk"],
  updated: "2025-02-21",
});

datasets.push({
  id: "clinical-trials",
  name: "Clinical Trials Outcomes",
  description:
    "Structured outcomes and adverse events from 12,000 completed trials.",
  provider: "MedRegistry",
  category: "health",
  priceXlm: 430,
  sizeBytes: 1_800_000_000,
  rows: 12_000,
  tags: ["health", "trials", "outcomes"],
  updated: "2025-02-28",
});

datasets.push({
  id: "solar-output",
  name: "Rooftop Solar Output",
  description:
    "Five-minute generation data from 90,000 residential solar installations.",
  provider: "SunLedger",
  category: "energy",
  priceXlm: 260,
  sizeBytes: 7_300_000_000,
  rows: 210_000_000,
  tags: ["energy", "solar", "renewables"],
  updated: "2025-03-06",
});

datasets.push({
  id: "transit-ridership",
  name: "Public Transit Ridership",
  description:
    "Daily boardings by route and stop for 140 metropolitan transit agencies.",
  provider: "TransitGrid",
  category: "mobility",
  priceXlm: 140,
  sizeBytes: 980_000_000,
  rows: 24_000_000,
  tags: ["mobility", "transit", "ridership"],
  updated: "2025-03-13",
});

datasets.push({
  id: "smart-home",
  name: "Smart Home Telemetry",
  description:
    "Opt-in energy and occupancy telemetry from 30,000 connected homes.",
  provider: "HomeStream",
  category: "iot",
  priceXlm: 200,
  sizeBytes: 4_200_000_000,
  rows: 98_000_000,
  tags: ["iot", "smart-home", "energy"],
  updated: "2025-03-20",
});
