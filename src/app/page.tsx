import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DatasetGrid from "@/components/DatasetGrid";
import { featuredDatasets } from "@/lib/queries";

export default function Home() {
  const featured = featuredDatasets(3);
  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 font-sans dark:bg-zinc-950">
      <Header />
      <main className="flex-1">
        <section className="mx-auto flex max-w-4xl flex-col items-center px-6 py-24 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-5xl">
            Tokenize. License. Trade.
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
            DataMint is a decentralized data asset protocol on Stellar. Mint
            datasets as tokens, license access, and trade on a global marketplace.
          </p>
          <Link
            href="/datasets"
            className="mt-10 rounded-full bg-zinc-900 px-6 py-3 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            Explore datasets
          </Link>
        </section>
        <section className="mx-auto max-w-6xl px-6 pb-24">
          <h2 className="mb-6 text-xl font-semibold text-zinc-900 dark:text-white">
            Featured datasets
          </h2>
          <DatasetGrid datasets={featured} />
        </section>
      </main>
      <Footer />
    </div>
  );
}
