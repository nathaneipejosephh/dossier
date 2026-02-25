"use client";

import { motion } from "framer-motion";

interface ReportHeroProps {
  name: string;
  ticker: string;
  sicDescription: string;
}

export function ReportHero({ name, ticker, sicDescription }: ReportHeroProps) {
  return (
    <section className="relative flex min-h-[60vh] flex-col items-center justify-center overflow-hidden px-6 py-24">
      <div className="cinematic-gradient absolute inset-0" />
      <div className="relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="mb-6 inline-block rounded-full border border-dossier-ash/40 bg-dossier-charcoal/60 px-4 py-1.5 text-sm font-medium tracking-widest text-dossier-gold"
        >
          {ticker}
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="font-serif text-display font-normal leading-none tracking-tight text-dossier-cream"
        >
          {name}
        </motion.h1>
        {sicDescription && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-6 text-lg text-dossier-silver"
          >
            {sicDescription}
          </motion.p>
        )}
      </div>
    </section>
  );
}
