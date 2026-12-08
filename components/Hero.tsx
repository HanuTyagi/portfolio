"use client";

import { motion, type Variants } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTripleTap } from "@/hooks/useTripleTap";
import { useDesktop } from "@/components/DesktopContext";
import { unlockSecret } from "@/lib/secrets";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

export default function Hero() {
  const router = useRouter();
  const { openDesktop } = useDesktop();

  const { handleTap } = useTripleTap({
    onTripleTap: () => {
      unlockSecret("whoami");
      document.body.classList.add("bg-glitch-active");
      setTimeout(() => {
        document.body.classList.remove("bg-glitch-active");
        router.push("/about");
      }, 400);
    },
  });

  return (
    <section className="relative z-10 pt-16 pb-20 md:pt-24 md:pb-28 px-5 md:px-8 border-b border-[var(--border)]">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7"
        >
          <motion.p
            variants={itemVariants}
            className="font-mono text-xs text-[var(--muted)] mb-5 flex items-center gap-2"
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--signal)] opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--signal)]" />
            </span>
            <span>M.Tech CSE at UPES · Penetration Testing &amp; Malware Analysis</span>
          </motion.p>

          <motion.h1
            variants={itemVariants}
            onClick={handleTap}
            title="Triple-tap to read whoami"
            className="heading-font text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[var(--fg)] leading-[1.08] mb-6 cursor-pointer select-none"
          >
            Bhavishya Tyagi
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-[var(--muted)] leading-relaxed max-w-2xl mb-8"
          >
            I study how software breaks, build Python security tools to catch it, and automate the repetitive parts of reconnaissance and malware triage.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-3 mb-10">
            <a href="#projects" className="btn-primary">
              View projects
            </a>
            <button
              type="button"
              onClick={() => openDesktop()}
              className="btn-secondary"
            >
              Launch Desktop OS
            </button>
            <a href="#lab" className="text-sm text-[var(--muted)] hover:text-[var(--fg)] px-2 py-2 editorial-link">
              Play Packet Defender
            </a>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[var(--muted)] font-mono"
          >
            <a href="https://github.com/HanuTyagi" target="_blank" rel="noreferrer" className="editorial-link">
              github.com/HanuTyagi
            </a>
            <a href="https://tryhackme.com/p/BhavishyaTyagi" target="_blank" rel="noreferrer" className="editorial-link">
              TryHackMe (Top 8%)
            </a>
            <a href="https://www.linkedin.com/in/Bhavishya-Hanu/" target="_blank" rel="noreferrer" className="editorial-link">
              LinkedIn
            </a>
          </motion.div>
        </motion.div>

        <motion.aside
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.16, ease: "easeOut" }}
          whileHover={{ y: -2 }}
          className="lg:col-span-5 workbench-card rounded-lg overflow-hidden"
        >
          {/* Mini window chrome */}
          <div className="px-4 py-2.5 bg-[var(--surface-elevated)] border-b border-[var(--border)] flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[var(--border-strong)]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[var(--border-strong)]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[var(--border-strong)]" />
              <span className="ml-2 font-mono text-xs text-[var(--muted)]">field-dossier.md</span>
            </div>
            <span className="font-mono text-xs text-[var(--accent)]">Dehradun, IN</span>
          </div>

          <div className="p-6">
            <dl className="space-y-4 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-[var(--muted)]">Current Focus</dt>
                <dd className="text-right text-[var(--fg)] font-medium">Malware Detection &amp; Red Teaming</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[var(--muted)]">Certs in Prep</dt>
                <dd className="text-right text-[var(--fg)] font-mono text-xs">CRTP · CNSP</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[var(--muted)]">Origin Story</dt>
                <dd className="text-right text-[var(--fg)]">
                  <Link href="/about" className="editorial-link">
                    8th-grade LAN game mods
                  </Link>
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[var(--muted)]">Off the Clock</dt>
                <dd className="text-right font-mono text-xs text-[var(--muted)]">
                  Locked (find the Police Box)
                </dd>
              </div>
            </dl>

            <div className="mt-6 pt-4 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
              <button
                type="button"
                onClick={() => openDesktop("terminal")}
                className="text-[var(--accent)] hover:underline"
              >
                Open interactive terminal ↗
              </button>
              <button
                type="button"
                onClick={() => openDesktop("game")}
                className="text-[var(--signal)] hover:underline"
              >
                Run packet_defender.exe
              </button>
            </div>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
