"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useDesktop } from "@/components/DesktopContext";
import { getUnlockedSecrets, SECRETS, unlockSecret, type SecretId } from "@/lib/secrets";
import { applyTheme, type ThemeName } from "@/lib/theme";

interface PaletteAction {
  id: string;
  label: string;
  hint: string;
  run: () => void;
}

const STATIC_COMMANDS: Record<string, string[]> = {
  help: [
    "Available commands:",
    "  os / desktop   — boot bhavishya-os interactive desktop",
    "  play           — launch Packet Defender mini-game",
    "  flags          — show CTF secret progress (0-6)",
    "  theme <name>   — workbench | paper | phosphor",
    "  whoami         — open personal story (/about)",
    "  ls arsenal     — inspect all 8 security tools (/arsenal)",
    "  cat certs.txt  — view certifications & learning (/certifications)",
    "  tardis         — materialize somewhere off the clock",
    "  sudo           — nice try",
    "  flag           — decode the hidden source flag",
    "  clear          — clear terminal output",
  ],
  sudo: [
    "bhavishya is not in the sudoers file. This incident will be reported (to nobody, it's a static portfolio).",
  ],
  flag: [
    "ZmxhZ3tjb25zMGwzX3c0cnIxMHJfMHgyYX0=  ->  flag{c0ns0l3_w4rr10r_0x2a}",
    "Bonus: check /robots.txt, /.well-known/security.txt, or score 800+ in Packet Defender.",
  ],
};

export default function CommandPalette() {
  const router = useRouter();
  const { openDesktop } = useDesktop();
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [terminalLines, setTerminalLines] = useState<string[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [unlocked, setUnlocked] = useState<SecretId[]>([]);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setUnlocked(getUnlockedSecrets());
    const onSecretsUpdated = (e: Event) => {
      const detail = (e as CustomEvent<{ unlocked: SecretId[] }>).detail;
      if (detail?.unlocked) setUnlocked(detail.unlocked);
    };
    window.addEventListener("secrets-updated", onSecretsUpdated);
    return () => window.removeEventListener("secrets-updated", onSecretsUpdated);
  }, []);

  const actions = useMemo<PaletteAction[]>(
    () => [
      { id: "os", label: "Launch Interactive Desktop (bhavishya-os)", hint: "Alt+D", run: () => openDesktop() },
      { id: "game", label: "Play Packet Defender", hint: "Mini-game", run: () => openDesktop("game") },
      { id: "home", label: "Home", hint: "/", run: () => router.push("/") },
      { id: "projects", label: "Featured Projects", hint: "/#projects", run: () => router.push("/#projects") },
      { id: "experience", label: "Experience & Education", hint: "/#experience", run: () => router.push("/#experience") },
      { id: "about", label: "About — whoami", hint: "/about", run: () => router.push("/about") },
      { id: "arsenal", label: "Tool Arsenal (8 tools)", hint: "/arsenal", run: () => router.push("/arsenal") },
      { id: "certs", label: "Certifications & Learning", hint: "/certifications", run: () => router.push("/certifications") },
    ],
    [openDesktop, router]
  );

  const filteredActions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) => item.label.toLowerCase().includes(q) || item.hint.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
        return;
      }

      if (!isInput && e.key === "/" && !isOpen) {
        e.preventDefault();
        setIsOpen(true);
        return;
      }

      if (e.key === "Escape" && isOpen) {
        e.preventDefault();
        setIsOpen(false);
      }
    };

    const handleOpenEvent = () => setIsOpen(true);

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("open-command-palette", handleOpenEvent);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("open-command-palette", handleOpenEvent);
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      const id = setTimeout(() => inputRef.current?.focus(), 30);
      return () => clearTimeout(id);
    }
    setQuery("");
  }, [isOpen]);

  const executeCommand = (raw: string): boolean => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return false;

    if (cmd === "clear") {
      setTerminalLines([]);
      setQuery("");
      return true;
    }
    if (cmd === "os" || cmd === "desktop") {
      setIsOpen(false);
      openDesktop();
      return true;
    }
    if (cmd === "play" || cmd === "game" || cmd === "packet") {
      setIsOpen(false);
      openDesktop("game");
      return true;
    }
    if (cmd === "whoami") {
      setIsOpen(false);
      router.push("/about");
      return true;
    }
    if (cmd === "ls arsenal" || cmd === "arsenal") {
      setIsOpen(false);
      router.push("/arsenal");
      return true;
    }
    if (cmd === "cat certs.txt" || cmd === "certs") {
      setIsOpen(false);
      router.push("/certifications");
      return true;
    }
    if (cmd === "tardis" || cmd === "doctor who" || cmd === "vortex" || cmd === "hobbies") {
      setIsOpen(false);
      router.push("/hobbies");
      return true;
    }
    if (cmd === "flags" || cmd === "secrets") {
      const current = getUnlockedSecrets();
      setTerminalLines([
        `Secrets unlocked: ${current.length}/${SECRETS.length}`,
        ...SECRETS.map(
          (s) => `  [${current.includes(s.id) ? "x" : " "}] ${s.title} — ${s.hint}`
        ),
      ]);
      setQuery("");
      return true;
    }
    if (cmd.startsWith("theme ")) {
      const arg = cmd.replace("theme ", "").trim() as ThemeName;
      if (arg === "workbench" || arg === "paper" || arg === "phosphor") {
        applyTheme(arg);
        setTerminalLines([`Theme switched to: ${arg}`]);
      } else {
        setTerminalLines(["Usage: theme <workbench|paper|phosphor>"]);
      }
      setQuery("");
      return true;
    }
    if (cmd === "flag") {
      unlockSecret("flag");
      setTerminalLines(STATIC_COMMANDS.flag);
      setQuery("");
      return true;
    }
    if (cmd in STATIC_COMMANDS) {
      setTerminalLines(STATIC_COMMANDS[cmd]);
      setQuery("");
      return true;
    }
    return false;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (executeCommand(query)) return;
    const selected = filteredActions[activeIndex];
    if (selected) {
      setIsOpen(false);
      selected.run();
    }
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (filteredActions.length ? (prev + 1) % filteredActions.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) =>
        filteredActions.length ? (prev - 1 + filteredActions.length) % filteredActions.length : 0
      );
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-[100] bg-black/70 flex items-start justify-center pt-[12vh] px-4"
        >
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            data-overlay-top="true"
            className="w-full max-w-lg rounded-lg bg-[var(--surface)] border border-[var(--border-strong)] shadow-2xl overflow-hidden"
          >
            <form onSubmit={handleSubmit} className="flex items-center border-b border-[var(--border)] px-4 py-3 gap-3">
              <span className="font-mono text-sm text-[var(--accent)]">$</span>
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder="Jump anywhere or type 'os', 'flags', 'theme paper', 'help'..."
                className="w-full bg-transparent text-sm text-[var(--fg)] placeholder:text-[var(--muted)] focus:outline-none font-mono"
              />
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="text-xs font-mono text-[var(--muted)] hover:text-[var(--fg)] px-1.5 py-0.5 border border-[var(--border)] rounded"
              >
                ESC
              </button>
            </form>

            {terminalLines.length > 0 && (
              <div className="px-4 py-3 bg-[var(--bg)] border-b border-[var(--border)] font-mono text-xs text-[var(--signal)] space-y-1 max-h-48 overflow-y-auto">
                {terminalLines.map((line, i) => (
                  <div key={i} className="whitespace-pre-wrap">
                    {line}
                  </div>
                ))}
              </div>
            )}

            <div className="max-h-72 overflow-y-auto p-2">
              {filteredActions.length > 0 ? (
                filteredActions.map((action, index) => (
                  <button
                    key={action.id}
                    type="button"
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => {
                      setIsOpen(false);
                      action.run();
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded text-sm text-left transition-colors ${
                      index === activeIndex
                        ? "bg-[var(--surface-elevated)] text-[var(--fg)]"
                        : "text-[var(--muted)] hover:text-[var(--fg)]"
                    }`}
                  >
                    <span>{action.label}</span>
                    <span className="font-mono text-xs text-[var(--muted)]">{action.hint}</span>
                  </button>
                ))
              ) : (
                <div className="px-3 py-4 text-xs font-mono text-[var(--muted)]">
                  No matching route. Press Enter to run &ldquo;{query}&rdquo; as a command, or type &ldquo;help&rdquo;.
                </div>
              )}
            </div>

            <div className="px-4 py-2 bg-[var(--bg)] border-t border-[var(--border)] flex items-center justify-between text-[11px] font-mono text-[var(--muted)]">
              <span>Secrets unlocked: {unlocked.length}/{SECRETS.length}</span>
              <button
                type="button"
                onClick={() => executeCommand("flags")}
                className="text-[var(--accent)] hover:underline"
              >
                View tracker
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
