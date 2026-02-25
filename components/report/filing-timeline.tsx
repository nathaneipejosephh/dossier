import type { RecentFiling } from "@/lib/edgar/types";

interface FilingTimelineProps {
  filings: RecentFiling[];
}

const formColors: Record<string, string> = {
  "10-K": "bg-dossier-gold/20 text-dossier-gold border-dossier-gold/30",
  "10-Q": "bg-dossier-blue/20 text-dossier-blue border-dossier-blue/30",
  "8-K": "bg-dossier-silver/20 text-dossier-silver border-dossier-silver/30",
};

export function FilingTimeline({ filings }: FilingTimelineProps) {
  if (!filings.length) return null;

  return (
    <section className="mx-auto max-w-3xl px-6 py-16">
      <h2 className="mb-8 text-center font-serif text-3xl text-dossier-cream">
        Recent Filings
      </h2>
      <div className="relative">
        <div className="absolute left-4 top-0 h-full w-px bg-dossier-ash/40" />
        <div className="space-y-6">
          {filings.map((filing, i) => (
            <div key={i} className="relative flex items-start gap-6 pl-10">
              <div className="absolute left-2.5 top-2 h-3 w-3 rounded-full border border-dossier-ash bg-dossier-charcoal" />
              <div className="flex flex-1 items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span
                    className={`rounded-md border px-2.5 py-0.5 text-xs font-semibold ${
                      formColors[filing.form] || formColors["8-K"]
                    }`}
                  >
                    {filing.form}
                  </span>
                  <span className="text-sm text-dossier-cream/80">
                    {filing.description}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-dossier-silver">
                    {filing.date}
                  </span>
                  <a
                    href={filing.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-dossier-gold/70 transition-colors hover:text-dossier-gold"
                  >
                    View &rarr;
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
