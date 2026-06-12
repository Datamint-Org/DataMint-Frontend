import { formatXlm } from "@/lib/format";

export default function PriceTag({ priceXlm }: { priceXlm: number }) {
  return (
    <span className="text-sm font-semibold text-zinc-900 dark:text-white">
      {formatXlm(priceXlm)}
    </span>
  );
}
