"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-dossier-black via-dossier-black to-dossier-charcoal" />
      <div className="cinematic-gradient absolute inset-0" />

      {/* Subtle grid lines */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(201,168,76,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.3) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative z-10 flex flex-col items-center gap-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.21, 0.47, 0.32, 0.98] }}
        >
          <h1 className="font-serif text-display text-dossier-cream">
            DOSSIER
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="max-w-lg text-xl text-dossier-silver"
        >
          Investor intelligence, dramatized. Understand any public company
          through cinematic financial research.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <Link
            href="/search"
            className="group inline-flex items-center gap-2 rounded-full border border-dossier-gold/40 bg-dossier-gold/10 px-8 py-3.5 text-sm font-semibold uppercase tracking-widest text-dossier-gold transition-all hover:bg-dossier-gold/20 hover:shadow-lg hover:shadow-dossier-gold/10"
          >
            Begin Research
            <span className="transition-transform group-hover:translate-x-1">
              &rarr;
            </span>
          </Link>
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dossier-black to-transparent" />
    </section>
  );
}
