"use client";

import { useState } from "react";

interface PdfExportButtonProps {
  ticker: string;
}

export function PdfExportButton({ ticker }: PdfExportButtonProps) {
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = async () => {
    setIsExporting(true);
    try {
      const { generatePdf } = await import("@/lib/pdf/generate");
      const date = new Date().toISOString().split("T")[0];
      await generatePdf("report-content", `dossier-${ticker}-${date}.pdf`);
    } catch (error) {
      console.error("PDF export failed:", error);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <button
      onClick={handleExport}
      disabled={isExporting}
      className="fixed bottom-8 right-8 z-40 flex items-center gap-2 rounded-full border border-dossier-ash/40 bg-dossier-charcoal/80 px-5 py-3 text-sm font-medium text-dossier-cream backdrop-blur-md transition-all hover:border-dossier-gold/40 hover:text-dossier-gold disabled:opacity-50"
    >
      {isExporting ? (
        <>
          <div className="h-4 w-4 animate-spin rounded-full border-2 border-dossier-ash border-t-dossier-gold" />
          Exporting...
        </>
      ) : (
        <>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          Export PDF
        </>
      )}
    </button>
  );
}
