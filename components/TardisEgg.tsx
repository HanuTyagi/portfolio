"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { unlockSecret } from "@/lib/secrets";

export default function TardisEgg() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        title="Earl's Court Police Box"
        className="text-xs font-mono text-[var(--muted)] hover:text-[#60a5fa] transition-colors"
      >
        51.4921° N, 0.1929° W
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[110] bg-black/80 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 10 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label="TARDIS Materialization"
              data-overlay-top="true"
              className="w-full max-w-md rounded-lg bg-[var(--surface)] border border-[#3b82f6]/50 p-6 text-left shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <div className="font-mono text-xs text-[#60a5fa] mb-1">
                    Type 40 TT Capsule · Dematerialization Lock
                  </div>
                  <h3 className="heading-font text-xl font-bold text-[var(--fg)]">
                    It&apos;s bigger on the inside.
                  </h3>
                </div>
                <motion.img
                  src="/tardis.png"
                  alt="TARDIS"
                  initial={{ opacity: 0.2, scale: 0.85 }}
                  animate={{ opacity: [0.3, 1, 0.4, 1], scale: 1 }}
                  transition={{ duration: 1.4, ease: "easeInOut" }}
                  className="w-14 h-14 object-contain shrink-0 drop-shadow-[0_0_14px_rgba(59,130,246,0.55)]"
                />
              </div>

              <p className="text-sm text-[var(--muted)] leading-relaxed mb-5">
                You found the secret door. The public site only covers work and code—inside the Police Box lives the off-the-clock archive: 1,622 web novels, Stargate SG-1, and Doctor Who.
              </p>

              <div className="flex items-center justify-between gap-3 pt-4 border-t border-[var(--border)]">
                <Link
                  href="/hobbies"
                  onClick={() => {
                    unlockSecret("tardis");
                    setOpen(false);
                  }}
                  className="inline-flex items-center justify-center px-4 py-2 rounded font-semibold text-xs bg-[#3b82f6] text-white hover:bg-[#2563eb] transition-colors"
                >
                  Step inside the TARDIS
                </Link>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="btn-secondary text-xs py-2 px-3"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
