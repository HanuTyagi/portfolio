"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { CERTIFICATIONS, EDUCATION, EXPERIENCE } from "@/constants/portfolio";

export default function Experience() {
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 55%"],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="relative z-10 py-20 md:py-24 px-5 md:px-8 border-b border-[var(--border)]">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <h2 className="heading-font text-3xl md:text-4xl font-bold tracking-tight text-[var(--fg)]">
            Experience &amp; Background
          </h2>
          <p className="text-[var(--muted)] mt-2 max-w-2xl">
            Hands-on penetration testing, security simulations, academic foundation, and industry certifications.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Scroll-linked Experience Timeline */}
          <div className="lg:col-span-7">
            <h3 className="font-mono text-xs text-[var(--muted)] mb-6">Work &amp; Simulations</h3>
            <div ref={timelineRef} className="relative ml-2 space-y-10">
              {/* Static track */}
              <div className="absolute left-0 top-1.5 bottom-2 w-[1px] bg-[var(--border)]" aria-hidden="true" />
              {/* Animated scroll-drawn amber line */}
              <motion.div
                style={{ scaleY: lineScaleY }}
                className="absolute left-0 top-1.5 bottom-2 w-[2px] -ml-[0.5px] bg-[var(--accent)] origin-top"
                aria-hidden="true"
              />

              {EXPERIENCE.map((exp, idx) => (
                <motion.div
                  key={`${exp.company}-${exp.period}`}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.35, delay: idx * 0.08 }}
                  className="relative pl-7"
                >
                  <span
                    className={`absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full border border-[var(--bg)] ${
                      exp.kind === "Internship" ? "bg-[var(--accent)]" : "bg-[var(--border-strong)]"
                    }`}
                    aria-hidden="true"
                  />
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[var(--muted)] mb-1.5">
                    <span>{exp.period}</span>
                    {exp.kind && (
                      <span className="px-1.5 py-0.5 rounded border border-[var(--border)] text-[var(--fg)]/80">
                        {exp.kind}
                      </span>
                    )}
                  </div>
                  <h4 className="heading-font text-xl font-bold text-[var(--fg)]">{exp.company}</h4>
                  <div className="text-sm text-[var(--accent)] mb-2">{exp.role}</div>
                  <p className="text-sm text-[var(--muted)] leading-relaxed max-w-xl">
                    {exp.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Education & Certifications */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h3 className="font-mono text-xs text-[var(--muted)] mb-4">Education</h3>
              <div className="space-y-3">
                {EDUCATION.map((item, idx) => (
                  <motion.div
                    key={item.degree}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.35, delay: idx * 0.07 }}
                    className="workbench-card rounded-lg p-4"
                  >
                    <div className="flex items-center justify-between text-xs font-mono text-[var(--muted)] mb-1">
                      <span>{item.institute}</span>
                      <span>{item.period}</span>
                    </div>
                    <div className="heading-font text-base font-semibold text-[var(--fg)]">
                      {item.degree}
                    </div>
                    <div className="text-xs font-mono text-[var(--accent)] mt-1 tabular-nums">
                      {item.score}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-mono text-xs text-[var(--muted)]">Certifications</h3>
                <Link href="/certifications" className="text-xs font-mono editorial-link">
                  Full log ↗
                </Link>
              </div>
              <motion.ul
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.35 }}
                className="workbench-card rounded-lg p-5 space-y-3 text-sm text-[var(--fg)]"
              >
                {CERTIFICATIONS.map((cert) => (
                  <li key={cert} className="flex items-start gap-2.5">
                    <span className="text-[var(--accent)] font-mono mt-0.5">›</span>
                    <span>{cert}</span>
                  </li>
                ))}
              </motion.ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
