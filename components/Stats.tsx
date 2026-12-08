"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { PROFILE_STATS } from "@/constants/portfolio";
import type { PortfolioStat } from "@/types/portfolio";

function StatCard({ stat }: { stat: PortfolioStat }) {
  const router = useRouter();
  const hoverTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [isFlipped, setIsFlipped] = useState(false);

  const clearHoverTimer = () => {
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  };

  const handleMouseEnter = () => {
    if (stat.title === "TryHackMe Rank") {
      clearHoverTimer();
      hoverTimerRef.current = setTimeout(() => {
        setIsFlipped(true);
      }, 2000);
    }
  };

  const handleMouseLeave = () => {
    clearHoverTimer();
    setIsFlipped(false);
  };

  const handleClick = (e: React.MouseEvent) => {
    if (isFlipped) {
      e.preventDefault();
      router.push("/certifications");
    }
  };

  useEffect(() => () => clearHoverTimer(), []);

  return (
    <a
      href={isFlipped ? "/certifications" : stat.link}
      target={isFlipped ? "_self" : "_blank"}
      rel={isFlipped ? undefined : "noopener noreferrer"}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onTouchStart={handleMouseEnter}
      onTouchEnd={handleMouseLeave}
      onClick={handleClick}
      className="workbench-card block rounded-lg p-5 relative h-32 overflow-hidden"
    >
      <AnimatePresence mode="wait">
        {isFlipped ? (
          <motion.div
            key="back"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 flex flex-col items-center justify-center bg-[var(--surface-elevated)] border border-[var(--accent)] rounded-lg p-4 text-center"
          >
            <span className="heading-font text-base font-bold text-[var(--fg)] mb-1">
              Certifications Found
            </span>
            <span className="text-xs font-mono text-[var(--accent)]">
              Open /certifications
            </span>
          </motion.div>
        ) : (
          <motion.div
            key="front"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="h-full flex flex-col justify-between"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-[var(--muted)]">{stat.title}</span>
              <span className="text-xs font-mono text-[var(--muted)]">↗</span>
            </div>
            <div>
              <div className="heading-font text-3xl font-bold text-[var(--fg)] tabular-nums">
                {stat.value}
              </div>
              <div className="text-xs text-[var(--muted)] mt-1">{stat.description}</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </a>
  );
}

export default function Stats() {
  return (
    <section aria-label="Profile metrics" className="py-12 px-5 md:px-8 border-b border-[var(--border)]">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
        {PROFILE_STATS.map((stat) => (
          <StatCard key={stat.title} stat={stat} />
        ))}
      </div>
    </section>
  );
}
