import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Certifications & Learning",
  description:
    "Active cybersecurity certifications (CEH v12), CRTP/CNSP preparation, and archived credentials.",
};

export default function Certifications() {
  const currentLearning = [
    {
      title: "Biohacking Essentials",
      desc: "Optimize your body, mind, and performance with science and awareness.",
    },
    {
      title: "Medical Device Penetration Testing",
      desc: "From fundamentals to advanced exploitation of connected medical systems.",
    },
    {
      title: "Start Writing Fiction",
      desc: "Getting started with fiction writing, focusing on the central craft of character creation.",
    },
  ];

  const prep = [
    "Certified Red Team Practitioner (CRTP)",
    "Certified Network Security Practitioner (CNSP)",
  ];

  const expired = [
    "Introduction to Critical Infrastructure Protection (ICIP) by OPSWAT Academy",
    "OPSWAT Network Security Associate (ONSA)",
    "OPSWAT Web Traffic Protection Associate (OWPA)",
    "OPSWAT Data Transfer Security Associate (ODSA)",
    "OPSWAT Email Security Associate (OESA)",
    "OPSWAT File Security Associate (OFSA)",
    "OPSWAT Secure Storage Associate (OSSA)",
    "OPSWAT Endpoint Compliance Associate (OECA)",
    "OPSWAT Legacy System Security Associate (OLSA)",
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-5xl w-full mx-auto px-5 md:px-8 py-16 md:py-24">
        <Link href="/" className="text-sm font-mono text-[var(--muted)] hover:text-[var(--fg)] editorial-link">
          ← Back to home
        </Link>

        <header className="mt-8 mb-12">
          <div className="font-mono text-xs text-[var(--accent)] mb-2">cat certs.txt</div>
          <h1 className="heading-font text-4xl md:text-5xl font-bold tracking-tight text-[var(--fg)] glitch-text" data-text="Certifications & Learning">
            Certifications &amp; Learning
          </h1>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-8">
            <section className="workbench-card rounded-lg p-6">
              <h2 className="heading-font text-xl font-bold text-[var(--fg)] pb-3 mb-4 border-b border-[var(--border)]">
                Current Objectives
              </h2>
              <ul className="space-y-3 text-sm text-[var(--muted)]">
                {prep.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="text-[var(--accent)] font-mono">›</span>
                    <span>
                      Preparing for <strong className="text-[var(--fg)]">{item}</strong>
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="workbench-card rounded-lg p-6">
              <h2 className="heading-font text-xl font-bold text-[var(--fg)] pb-3 mb-4 border-b border-[var(--border)]">
                Currently Learning
              </h2>
              <div className="space-y-5">
                {currentLearning.map((item) => (
                  <div key={item.title}>
                    <h3 className="heading-font font-semibold text-[var(--fg)] text-base mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[var(--muted)] leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="space-y-8">
            <section className="workbench-card rounded-lg p-6">
              <h2 className="heading-font text-xl font-bold text-[var(--fg)] pb-3 mb-4 border-b border-[var(--border)]">
                Active Highlight
              </h2>
              <ul className="space-y-3 text-sm text-[var(--muted)]">
                <li className="flex items-start gap-2.5">
                  <span className="text-[var(--signal)] font-mono">✓</span>
                  <span>
                    <strong className="text-[var(--fg)]">Certified Ethical Hacker (CEH v12)</strong> — Passed on 1st attempt during B.Tech
                  </span>
                </li>
              </ul>
            </section>

            <section className="workbench-card rounded-lg p-6 opacity-85">
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-[var(--border)]">
                <h2 className="heading-font text-xl font-bold text-[var(--muted)]">
                  Legacy / Expired
                </h2>
                <span className="text-xs font-mono text-[var(--muted)] border border-[var(--border)] px-2 py-0.5 rounded">
                  Archived
                </span>
              </div>
              <ul className="space-y-2 text-xs text-[var(--muted)]">
                {expired.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span>-</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
