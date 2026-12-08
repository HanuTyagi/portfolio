"use client";

import { motion } from "framer-motion";
import PacketGame from "@/components/PacketGame";
import { useDesktop } from "@/components/DesktopContext";

export default function InteractiveLab() {
  const { openDesktop } = useDesktop();

  return (
    <section id="lab" className="relative z-10 py-20 md:py-24 px-5 md:px-8 border-b border-[var(--border)]">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="font-mono text-xs text-[var(--signal)] mb-2">Interactive Lab</div>
            <h2 className="heading-font text-3xl md:text-4xl font-bold tracking-tight text-[var(--fg)]">
              Packet Defender &amp; Workbench OS
            </h2>
            <p className="text-[var(--muted)] mt-2 max-w-2xl">
              Try triaging live traffic right here, or launch the full draggable desktop environment with a working shell and tool explorer.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openDesktop("terminal")}
            className="btn-secondary shrink-0 text-xs font-mono"
          >
            Open in Desktop OS (Alt+D)
          </button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="workbench-card rounded-lg overflow-hidden"
        >
          <div className="px-4 py-2.5 bg-[var(--surface-elevated)] border-b border-[var(--border)] flex items-center justify-between text-xs font-mono">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ef4444]/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#e5a93c]/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#34d399]/80" />
              <span className="ml-2 text-[var(--fg)]">packet_defender.exe</span>
            </div>
            <button
              type="button"
              onClick={() => openDesktop("game")}
              className="text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
            >
              Pop out window ↗
            </button>
          </div>
          <div className="p-3 md:p-5">
            <PacketGame />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
