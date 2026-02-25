export function ReportSkeleton() {
  return (
    <div className="animate-pulse space-y-16 px-6 py-24">
      {/* Hero skeleton */}
      <div className="flex flex-col items-center gap-4">
        <div className="h-8 w-24 rounded-full bg-dossier-charcoal" />
        <div className="h-20 w-96 rounded-lg bg-dossier-charcoal" />
        <div className="h-5 w-48 rounded bg-dossier-charcoal" />
      </div>

      {/* Metrics skeleton */}
      <div className="mx-auto grid max-w-5xl grid-cols-3 gap-8">
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex flex-col items-center gap-3">
            <div className="h-4 w-20 rounded bg-dossier-charcoal" />
            <div className="h-16 w-40 rounded-lg bg-dossier-charcoal" />
          </div>
        ))}
      </div>

      {/* AI Summary skeleton */}
      <div className="mx-auto max-w-4xl">
        <div className="glass rounded-2xl p-8 space-y-4">
          <div className="h-8 w-48 mx-auto rounded bg-dossier-smoke" />
          <div className="h-10 w-32 mx-auto rounded-full bg-dossier-smoke" />
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-5 w-full rounded bg-dossier-smoke" />
          ))}
        </div>
      </div>

      {/* Chart skeletons */}
      {[1, 2].map((i) => (
        <div key={i} className="mx-auto max-w-4xl">
          <div className="h-80 rounded-xl bg-dossier-charcoal" />
        </div>
      ))}
    </div>
  );
}
