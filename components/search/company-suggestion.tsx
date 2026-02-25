interface CompanySuggestionProps {
  ticker: string;
  name: string;
  onSelect: () => void;
}

export function CompanySuggestion({
  ticker,
  name,
  onSelect,
}: CompanySuggestionProps) {
  return (
    <button
      onClick={onSelect}
      className="flex w-full items-center gap-4 px-5 py-3 text-left transition-colors hover:bg-dossier-smoke"
    >
      <span className="font-mono text-sm font-semibold text-dossier-gold">
        {ticker}
      </span>
      <span className="truncate text-sm text-dossier-cream/80">{name}</span>
    </button>
  );
}
