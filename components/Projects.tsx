"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { PROJECTS } from "@/constants/portfolio";

export default function Projects() {
  const [expandedTitle, setExpandedTitle] = useState<string | null>(PROJECTS[0]?.title ?? null);

  return (
    <section id="projects" className="relative z-10 py-20 md:py-24 px-5 md:px-8 border-b border-[var(--border)]">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="heading-font text-3xl md:text-4xl font-bold tracking-tight text-[var(--fg)]">
              Security Tooling &amp; Projects
            </h2>
            <p className="text-[var(--muted)] mt-2 max-w-2xl">
              Three core builds focused on static malware detection, adversary emulation, and network reconnaissance.
            </p>
          </div>
          <Link href="/arsenal" className="text-sm font-mono editorial-link shrink-0">
            Browse all 8 tools
          </Link>
        </div>

        <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {PROJECTS.map((project, index) => {
            const isOpen = expandedTitle === project.title;
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.35, delay: index * 0.06 }}
                className="py-6"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <span className="font-mono text-xs text-[var(--accent)] tabular-nums">
                        0{index + 1}
                      </span>
                      <h3 className="heading-font text-xl md:text-2xl font-bold text-[var(--fg)]">
                        {project.title}
                      </h3>
                      <span className="text-xs font-mono text-[var(--muted)] border border-[var(--border)] rounded px-2 py-0.5">
                        {project.category}
                      </span>
                    </div>
                    <p className="text-sm md:text-base text-[var(--muted)] max-w-3xl leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <button
                      type="button"
                      onClick={() => setExpandedTitle(isOpen ? null : project.title)}
                      aria-expanded={isOpen}
                      className="text-xs font-mono px-3 py-1.5 rounded border border-[var(--border-strong)] text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                    >
                      {isOpen ? "Hide architecture" : "Inspect architecture"}
                    </button>
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm font-medium editorial-link"
                    >
                      GitHub ↗
                    </a>
                  </div>
                </div>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.22, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <div className="mt-5 pt-4 border-t border-[var(--border)]/70 grid grid-cols-1 md:grid-cols-12 gap-6">
                        <div className="md:col-span-8">
                          <div className="font-mono text-xs text-[var(--muted)] mb-2">
                            Key modules &amp; mechanics
                          </div>
                          <ul className="space-y-1.5 text-sm text-[var(--fg)]">
                            {project.highlights?.map((item) => (
                              <li key={item} className="flex items-start gap-2.5">
                                <span className="text-[var(--accent)] mt-0.5">—</span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="md:col-span-4">
                          <div className="font-mono text-xs text-[var(--muted)] mb-2">Stack</div>
                          <div className="font-mono text-xs text-[var(--fg)] bg-[var(--surface)] border border-[var(--border)] rounded p-3">
                            {project.tech}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
