import { Dataset } from "@/lib/types";
import DatasetCard from "./DatasetCard";

export default function DatasetGrid({ datasets }: { datasets: Dataset[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {datasets.map((dataset) => (
        <DatasetCard key={dataset.id} dataset={dataset} />
      ))}
    </div>
  );
}
