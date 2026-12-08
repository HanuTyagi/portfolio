"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SECRETS, type SecretId } from "@/lib/secrets";

export default function SecretToast() {
  const [toast, setToast] = useState<{ title: string; count: number } | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onSecretsUpdated = (e: Event) => {
      const detail = (e as CustomEvent<{ unlocked: SecretId[]; newlyUnlocked?: SecretId }>).detail;
      if (!detail?.newlyUnlocked) return;
      const meta = SECRETS.find((s) => s.id === detail.newlyUnlocked);
      if (!meta) return;

      setToast({ title: meta.title, count: detail.unlocked.length });
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setToast(null), 3200);
    };

    window.addEventListener("secrets-updated", onSecretsUpdated);
    return () => {
      window.removeEventListener("secrets-updated", onSecretsUpdated);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.96 }}
          transition={{ duration: 0.2 }}
          role="status"
          aria-live="polite"
          className="fixed left-5 bottom-5 z-[120] rounded-lg bg-[var(--surface)] border border-[var(--accent)] px-4 py-3 shadow-xl font-mono text-xs flex items-center gap-3"
        >
          <span className="w-2 h-2 rounded-full bg-[var(--signal)] shrink-0" />
          <div>
            <div className="text-[var(--fg)] font-semibold">
              Secret unlocked: {toast.title}
            </div>
            <div className="text-[var(--muted)]">
              Progress: {toast.count} / {SECRETS.length} · Type &lsquo;flags&rsquo; in Ctrl+K
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
