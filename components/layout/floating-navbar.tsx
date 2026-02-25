"use client";

import { useEffect, useState } from "react";
import { useUser, useClerk } from "@clerk/nextjs";
import Link from "next/link";

export function FloatingNavbar() {
  const { user } = useUser();
  const { signOut } = useClerk();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed left-1/2 top-4 z-50 flex -translate-x-1/2 items-center gap-6 rounded-full border px-6 py-2.5 transition-all duration-300 ${
        scrolled
          ? "border-dossier-ash/60 bg-dossier-charcoal/90 backdrop-blur-lg"
          : "border-dossier-ash/20 bg-dossier-charcoal/40 backdrop-blur-md"
      }`}
    >
      <Link
        href="/"
        className="font-serif text-lg tracking-wide text-dossier-cream"
      >
        Dossier
      </Link>

      <div className="h-4 w-px bg-dossier-ash/40" />

      <Link
        href="/search"
        className="text-sm text-dossier-silver transition-colors hover:text-dossier-cream"
      >
        Research
      </Link>

      {user && (
        <>
          <div className="h-4 w-px bg-dossier-ash/40" />
          <button
            onClick={() => signOut({ redirectUrl: "/" })}
            className="text-sm text-dossier-silver transition-colors hover:text-dossier-cream"
          >
            Sign Out
          </button>
        </>
      )}
    </nav>
  );
}
