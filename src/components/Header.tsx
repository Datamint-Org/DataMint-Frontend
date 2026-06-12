import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b border-zinc-200 bg-white px-6 py-4 dark:border-zinc-800 dark:bg-zinc-900">
      <nav className="mx-auto flex max-w-6xl items-center justify-between">
        <Link href="/" className="text-xl font-semibold text-zinc-900 dark:text-white">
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
  );
}
