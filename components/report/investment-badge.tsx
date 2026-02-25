"use client";

import { motion } from "framer-motion";
import type { InvestmentType } from "@/lib/constants";

const badgeColors: Record<InvestmentType, string> = {
  Growth: "border-dossier-green/40 bg-dossier-green/10 text-dossier-green shadow-dossier-green/20",
  Value: "border-dossier-blue/40 bg-dossier-blue/10 text-dossier-blue shadow-dossier-blue/20",
  Dividend: "border-dossier-gold/40 bg-dossier-gold/10 text-dossier-gold shadow-dossier-gold/20",
  Speculative: "border-dossier-amber/40 bg-dossier-amber/10 text-dossier-amber shadow-dossier-amber/20",
  Avoid: "border-dossier-red/40 bg-dossier-red/10 text-dossier-red shadow-dossier-red/20",
};

interface InvestmentBadgeProps {
  type: InvestmentType;
}

export function InvestmentBadge({ type }: InvestmentBadgeProps) {
  return (
    <motion.span
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
      className={`inline-block rounded-full border px-5 py-2 text-sm font-semibold uppercase tracking-widest shadow-lg ${badgeColors[type]}`}
    >
      {type}
    </motion.span>
  );
}
