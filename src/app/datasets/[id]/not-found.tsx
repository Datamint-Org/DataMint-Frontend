import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function DatasetNotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 dark:bg-zinc-950">
      <Header />
      <main className="mx-auto flex max-w-3xl flex-1 flex-col items-center justify-center px-6 py-24 text-center">
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
          Dataset not found
        </h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          The dataset you are looking for does not exist or was removed.
        </p>
        <Link
          href="/datasets"
          className="mt-8 rounded-full bg-zinc-900 px-6 py-3 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          Browse all datasets
        </Link>
      </main>
      <Footer />
    </div>
  );
}
