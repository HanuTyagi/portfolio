import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Tool Arsenal",
  description:
    "Eight open-source security tools, scanners, and automation utilities built by Bhavishya Tyagi.",
};

const ARSENAL_PROJECTS = [
  {
    title: "Malware Scanner",
    description:
      "9-module Python static scanner combining signature matching, YARA rules, PE behavior analysis, entropy checks, and VirusTotal enrichment.",
    link: "https://github.com/HanuTyagi/Malware-Scanner",
  },
  {
    title: "FUDMal — Adversary Emulation Lab",
    description:
      "Windows-focused red/blue team training toolkit with 9 MITRE ATT&CK-mapped simulation tabs and optional auto-cleanup.",
    link: "https://github.com/HanuTyagi/FUDMal",
  },
  {
    title: "RedScan — Network Intelligence",
    description:
      "Unified GUI + FastAPI scanner with 80+ profiles, visual command factory, async parser, and adaptive PID+AIMD rate control.",
    link: "https://github.com/HanuTyagi/RedScan",
  },
  {
    title: "TeleCopy",
    description:
      "Telegram message copier and archiver built to safely extract and back up messages from channels for OSINT workflows.",
    link: "https://github.com/HanuTyagi/TeleCopy",
  },
  {
    title: "Devils-Cipher",
    description:
      "Custom encryption and decryption utility demonstrating cryptographic primitives and steganography concepts.",
    link: "https://github.com/HanuTyagi/Devils-Cipher",
  },
  {
    title: "Packet Sniffer",
    description:
      "Low-level network packet sniffer capable of intercepting and inspecting traffic to capture source/destination IPs and payloads.",
    link: "https://github.com/HanuTyagi/Packet-Sniffer",
  },
  {
    title: "Wi-Fi Attack & Defense",
    description:
      "Suite of automation scripts built around airmon-ng for wireless network auditing and defense.",
    link: "https://github.com/HanuTyagi/airmon-ng-script",
  },
  {
    title: "Random Password Generator",
    description:
      "High-entropy password generator designed to resist brute-force and dictionary attacks.",
    link: "https://github.com/HanuTyagi/R.P.G",
  },
];

export default function Arsenal() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-6xl w-full mx-auto px-5 md:px-8 py-16 md:py-24">
        <Link href="/" className="text-sm font-mono text-[var(--muted)] hover:text-[var(--fg)] editorial-link">
          ← Back to home
        </Link>

        <header className="mt-8 mb-12">
          <div className="font-mono text-xs text-[var(--accent)] mb-2">ls ./arsenal</div>
          <h1 className="heading-font text-4xl md:text-5xl font-bold tracking-tight text-[var(--fg)] glitch-text" data-text="Tool Arsenal">
            Tool Arsenal
          </h1>
          <p className="text-[var(--muted)] mt-3 max-w-2xl">
            Eight open-source security utilities, scanners, and automation scripts on GitHub.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ARSENAL_PROJECTS.map((project, idx) => (
            <a
              key={project.title}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="workbench-card rounded-lg p-6 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-2">
                  <span className="font-mono text-xs text-[var(--muted)] tabular-nums">
                    0{idx + 1}
                  </span>
                  <span className="font-mono text-xs text-[var(--accent)] opacity-80 group-hover:opacity-100">
                    GitHub ↗
                  </span>
                </div>
                <h2 className="heading-font text-xl font-bold text-[var(--fg)] group-hover:text-[var(--accent)] transition-colors mb-2">
                  {project.title}
                </h2>
                <p className="text-sm text-[var(--muted)] leading-relaxed">
                  {project.description}
                </p>
              </div>
            </a>
          ))}
        </div>
      </main>
    </div>
  );
}
