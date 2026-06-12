import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DatasetBrowser from "@/components/DatasetBrowser";

export default function DatasetsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 dark:bg-zinc-950">
      <Header />
      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-12">
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
          Data marketplace
        </h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          Discover and license tokenized datasets. Connect your Stellar wallet to
          mint or purchase access.
        </p>
        <div className="mt-8">
          <DatasetBrowser />
        </div>
      </main>
      <Footer />
    </div>
  );
}
