import Link from "next/link";

export default function DatasetsPage() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <header className="border-b border-zinc-200 bg-white px-6 py-4 dark:border-zinc-800 dark:bg-zinc-900">
        <nav className="mx-auto flex max-w-6xl items-center justify-between">
          <Link
            href="/"
            className="text-xl font-semibold text-zinc-900 dark:text-white"
          >
            DataMint
          </Link>
          <div className="flex gap-4">
            <Link
              href="/datasets"
              className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
            >
              Datasets
            </Link>
          </div>
        </nav>
      </header>
      <main className="mx-auto max-w-6xl px-6 py-12">
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
          Data marketplace
        </h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          Discover and license tokenized datasets. Connect your Stellar wallet to
          mint or purchase access.
        </p>
        <div className="mt-8 rounded-lg border border-zinc-200 bg-white p-8 dark:border-zinc-800 dark:bg-zinc-900">
          <p className="text-zinc-500 dark:text-zinc-400">
            No datasets yet. Mint your first dataset or check back later.
          </p>
        </div>
      </main>
    </div>
  );
}
