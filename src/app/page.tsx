import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 font-sans dark:bg-zinc-950">
      <header className="border-b border-zinc-200 bg-white px-6 py-4 dark:border-zinc-800 dark:bg-zinc-900">
        <nav className="mx-auto flex max-w-6xl items-center justify-between">
          <span className="text-xl font-semibold text-zinc-900 dark:text-white">
            DataMint
          </span>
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
      <main className="mx-auto flex max-w-4xl flex-1 flex-col items-center justify-center px-6 py-24 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-5xl">
          Tokenize. License. Trade.
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
          DataMint is a decentralized data asset protocol on Stellar. Mint
          datasets as tokens, license access, and trade on a global marketplace.
        </p>
        <div className="mt-10 flex gap-4">
          <Link
            href="/datasets"
            className="rounded-full bg-zinc-900 px-6 py-3 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            Explore datasets
          </Link>
        </div>
      </main>
    </div>
  );
}
