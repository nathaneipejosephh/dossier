import { SearchBar } from "@/components/search/search-bar";

export default function SearchPage() {
  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center px-6">
      <div className="cinematic-gradient absolute inset-0 pointer-events-none" />
      <div className="relative z-10 flex w-full max-w-2xl flex-col items-center gap-6">
        <h1 className="font-serif text-headline text-dossier-cream text-center">
          Enter a company.
        </h1>
        <p className="text-dossier-silver text-center">
          Search by ticker symbol or company name to generate your dossier.
        </p>
        <SearchBar />
      </div>
    </div>
  );
}
