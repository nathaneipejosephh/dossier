"use client";

import { useEffect, useRef } from "react";
import { useInView, useMotionValue, useSpring, motion } from "framer-motion";
import { formatCompactCurrency } from "@/lib/format";

interface CinematicNumberProps {
  value: number;
  className?: string;
}

export function CinematicNumber({ value, className = "" }: CinematicNumberProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, {
    stiffness: 50,
    damping: 30,
    restDelta: 0.01,
  });
  const displayRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [isInView, motionValue, value]);

  useEffect(() => {
    const unsubscribe = spring.on("change", (latest) => {
      if (displayRef.current) {
        displayRef.current.textContent = formatCompactCurrency(latest);
      }
    });
    return unsubscribe;
  }, [spring]);

  return (
    <motion.span ref={ref} className={className}>
      <span ref={displayRef}>{formatCompactCurrency(0)}</span>
    </motion.span>
  );
}
