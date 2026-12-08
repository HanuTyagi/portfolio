"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { unlockSecret } from "@/lib/secrets";

export default function Scanner() {
  const router = useRouter();
  const [isScanning, setIsScanning] = useState(false);
  const [alertText, setAlertText] = useState("Run Threat Scan");
  const scanTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const redirectTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimers = useCallback(() => {
    if (scanTimeoutRef.current) {
      clearTimeout(scanTimeoutRef.current);
      scanTimeoutRef.current = null;
    }
    if (redirectTimeoutRef.current) {
      clearTimeout(redirectTimeoutRef.current);
      redirectTimeoutRef.current = null;
    }
  }, []);

  const triggerScan = () => {
    clearTimers();

    if (isScanning) {
      unlockSecret("scanner");
      setAlertText("Threat detected — opening /arsenal...");
      redirectTimeoutRef.current = setTimeout(() => {
        setIsScanning(false);
        router.push("/arsenal");
      }, 650);
      return;
    }

    setIsScanning(true);
    setAlertText("Scanning surface... (click again to deploy)");
    scanTimeoutRef.current = setTimeout(() => {
      setIsScanning(false);
      setAlertText("Run Threat Scan");
    }, 3200);
  };

  useEffect(() => {
    if (isScanning) {
      document.body.classList.add("scanning-active");
    } else {
      document.body.classList.remove("scanning-active");
    }
  }, [isScanning]);

  useEffect(() => {
    return () => {
      document.body.classList.remove("scanning-active");
      clearTimers();
    };
  }, [clearTimers]);

  return (
    <>
      <button
        type="button"
        onClick={triggerScan}
        className={`text-xs font-mono px-3 py-1.5 rounded border transition-colors ${
          alertText.includes("Threat detected")
            ? "text-[var(--danger)] border-[var(--danger)] bg-[var(--danger)]/10"
            : isScanning
              ? "text-[var(--accent)] border-[var(--accent)] bg-[var(--accent)]/10"
              : "text-[var(--muted)] hover:text-[var(--fg)] border-[var(--border)] hover:border-[var(--border-strong)]"
        }`}
      >
        {alertText}
      </button>

      <AnimatePresence>
        {isScanning && (
          <motion.div
            initial={{ top: "-5%" }}
            animate={{ top: "105%" }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2.5, ease: "linear" }}
            className="fixed left-0 w-full h-0.5 bg-[var(--danger)] shadow-[0_0_16px_2px_rgba(248,113,113,0.5)] z-[9999] pointer-events-none"
          />
        )}
      </AnimatePresence>
    </>
  );
}
