"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { unlockSecret } from "@/lib/secrets";

const KONAMI_CODE = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

const SEQUENCE = [
  "INITIATING OVERRIDE PROTOCOL...",
  "BYPASSING PERIMETER TELEMETRY...",
  "DECRYPTING OPERATOR SESSION...",
  "ACCESS GRANTED.",
  "WELCOME, SYSTEM ADMINISTRATOR.",
  "SECRET FLAG: flag{k0n4m1_r00t_0verr1de}",
];

const MATRIX_GLYPHS = "01ABCDEF79XY#$%&*";

const STREAM_COLUMNS = Array.from({ length: 24 }, (_, idx) => ({
  left: `${idx * 4.15}%`,
  duration: `${2.4 + (idx % 5) * 0.45}s`,
  delay: `${(idx % 4) * 0.4}s`,
  text: Array.from(
    { length: 28 },
    (__, j) => MATRIX_GLYPHS[(idx * 7 + j * 3) % MATRIX_GLYPHS.length]
  ).join("\n"),
}));

function TerminalSequence({ onClose }: { onClose: () => void }) {
  const [lines, setLines] = useState<string[]>([]);

  useEffect(() => {
    unlockSecret("konami");
    let currentLine = 0;
    const interval = setInterval(() => {
      if (currentLine < SEQUENCE.length) {
        const nextText = SEQUENCE[currentLine];
        setLines((prev) => [...prev, nextText]);
        currentLine++;
      } else {
        clearInterval(interval);
      }
    }, 450);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      clearInterval(interval);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label="Konami override console"
      data-overlay-top="true"
      className="fixed inset-0 z-[130] bg-[#0a0c0f] text-[var(--signal)] font-mono flex flex-col p-6 md:p-10 overflow-hidden"
    >
      {/* Subtle Radar */}
      <div className="absolute inset-0 flex items-center justify-center opacity-15 pointer-events-none">
        <div className="relative w-[680px] h-[680px] border border-[var(--signal)] rounded-full">
          <div className="absolute inset-0 border border-[var(--signal)]/50 rounded-full scale-75" />
          <div className="absolute inset-0 border border-[var(--signal)]/30 rounded-full scale-50" />
          <div className="absolute top-1/2 left-0 w-full h-[1px] bg-[var(--signal)]/40" />
          <div className="absolute left-1/2 top-0 w-[1px] h-full bg-[var(--signal)]/40" />
          <div className="absolute top-1/2 left-1/2 w-1/2 h-1/2 origin-top-left animate-[spin_5s_linear_infinite] bg-gradient-to-br from-[var(--signal)]/30 to-transparent rounded-br-full border-r border-b border-[var(--signal)]" />
        </div>
      </div>

      {/* Deterministic Matrix Stream */}
      {lines.length >= SEQUENCE.length && (
        <div className="absolute inset-0 pointer-events-none opacity-20 overflow-hidden">
          {STREAM_COLUMNS.map((col, i) => (
            <div
              key={i}
              className="absolute top-[-100%] text-xs font-bold whitespace-pre animate-matrix-fall"
              style={{
                left: col.left,
                animationDuration: col.duration,
                animationDelay: col.delay,
              }}
            >
              {col.text}
            </div>
          ))}
        </div>
      )}

      {/* Terminal Output */}
      <div className="relative z-10 flex-1 max-w-3xl">
        <div className="text-xs text-[var(--muted)] mb-6">
          ROOT OVERRIDE // ESC TO EXIT
        </div>
        {lines.map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            className={`text-base md:text-2xl mb-3 ${
              line.includes("GRANTED") || line.includes("FLAG")
                ? "text-[var(--accent)] font-bold"
                : "text-[var(--fg)]"
            }`}
          >
            {`> ${line}`}
          </motion.div>
        ))}
        {lines.length < SEQUENCE.length && (
          <motion.span
            animate={{ opacity: [0, 1, 0] }}
            transition={{ repeat: Infinity, duration: 0.7 }}
            className="inline-block w-3 h-6 bg-[var(--signal)] align-middle"
          />
        )}
      </div>

      <button
        type="button"
        onClick={onClose}
        className="relative z-20 mt-auto self-start px-5 py-2.5 rounded border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors text-xs uppercase tracking-wider font-semibold"
      >
        Terminate Session (Esc)
      </button>
    </motion.div>
  );
}

export default function KonamiCode() {
  const sequenceRef = useRef<string[]>([]);
  const breachStageRef = useRef<"idle" | "shaking" | "terminal">("idle");
  const [breachStage, setBreachStage] = useState<"idle" | "shaking" | "terminal">("idle");

  useEffect(() => {
    breachStageRef.current = breachStage;
  }, [breachStage]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (breachStageRef.current !== "idle") return;
      const target = e.target as HTMLElement | null;
      if (target?.tagName === "INPUT" || target?.tagName === "TEXTAREA") return;

      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      const next = [...sequenceRef.current, key];
      if (next.length > KONAMI_CODE.length) {
        next.shift();
      }
      sequenceRef.current = next;

      if (next.join(",") === KONAMI_CODE.join(",")) {
        sequenceRef.current = [];
        setBreachStage("shaking");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Dedicated effect for shaking -> terminal transition + body shake animation
  useEffect(() => {
    if (breachStage !== "shaking") {
      document.body.style.animation = "";
      return;
    }

    document.body.style.animation = "konami-shake 0.1s infinite";
    const timer = setTimeout(() => {
      document.body.style.animation = "";
      setBreachStage("terminal");
    }, 750);

    return () => {
      clearTimeout(timer);
      document.body.style.animation = "";
    };
  }, [breachStage]);

  return (
    <>
      <style jsx global>{`
        @keyframes konami-shake {
          0% { transform: translate(2px, 1px); }
          25% { transform: translate(-2px, -1px); }
          50% { transform: translate(2px, -1px); }
          75% { transform: translate(-1px, 2px); }
          100% { transform: translate(0, 0); }
        }
      `}</style>

      <AnimatePresence>
        {breachStage === "terminal" && (
          <TerminalSequence onClose={() => setBreachStage("idle")} />
        )}
      </AnimatePresence>
    </>
  );
}
