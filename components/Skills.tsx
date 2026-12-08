"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CYBER_STATS, SKILL_GROUPS } from "@/constants/portfolio";

export default function Skills() {
  const [selectedGroup, setSelectedGroup] = useState<string>("All");
  const tabs = ["All", ...SKILL_GROUPS.map((g) => g.title)];

  const visibleGroups =
    selectedGroup === "All"
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.title === selectedGroup);

  return (
    <section id="skills" className="relative z-10 py-20 md:py-24 px-5 md:px-8 border-b border-[var(--border)]">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <h2 className="heading-font text-3xl md:text-4xl font-bold tracking-tight text-[var(--fg)]">
              Technical Capabilities
            </h2>
            <p className="text-[var(--muted)] mt-2 max-w-2xl">
              Languages, offensive/defensive methodologies, and day-to-day security tooling.
            </p>
          </div>

          {/* Interactive Filter Tabs */}
          <div className="flex flex-wrap gap-1.5 p-1 rounded-lg bg-[var(--surface)] border border-[var(--border)]">
            {tabs.map((tab) => {
              const active = selectedGroup === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setSelectedGroup(tab)}
                  className={`relative px-3 py-1.5 text-xs font-mono rounded-md transition-colors ${
                    active ? "text-[var(--accent-fg)] font-semibold" : "text-[var(--muted)] hover:text-[var(--fg)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skills-active-tab"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 bg-[var(--accent)] rounded-md z-0"
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className={`grid grid-cols-1 ${
            visibleGroups.length === 1 ? "lg:grid-cols-1" : "lg:grid-cols-3"
          } gap-6`}
        >
          {visibleGroups.map((group) => (
            <motion.div
              layout
              key={group.title}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="workbench-card rounded-lg p-6"
            >
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-[var(--border)]">
                <h3 className="heading-font text-lg font-semibold text-[var(--fg)]">
                  {group.title}
                </h3>
                <span className="font-mono text-xs text-[var(--muted)] tabular-nums">
                  {group.items.length}
                </span>
              </div>
              <ul className="flex flex-wrap gap-2 text-sm">
                {group.items.map((item) => (
                  <motion.li
                    key={item}
                    whileHover={{ y: -2, borderColor: "rgba(229, 169, 60, 0.7)" }}
                    transition={{ duration: 0.12 }}
                    className="px-2.5 py-1 rounded bg-[var(--bg)] border border-[var(--border)] text-[var(--fg)]/90 text-xs font-mono cursor-default"
                  >
                    {item}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          {CYBER_STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="workbench-card rounded-lg p-4"
            >
              <div className="heading-font text-2xl font-bold text-[var(--accent)] tabular-nums">
                {stat.value}
              </div>
              <div className="text-xs text-[var(--muted)] mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
