"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useDragControls } from "framer-motion";
import { useRouter } from "next/navigation";
import { useDesktop, type DesktopAppId } from "@/components/DesktopContext";
import PacketGame from "@/components/PacketGame";
import { CERTIFICATIONS, EDUCATION, EXPERIENCE, PROJECTS } from "@/constants/portfolio";
import { getUnlockedSecrets, SECRETS, unlockSecret, type SecretId } from "@/lib/secrets";
import { applyTheme, type ThemeName } from "@/lib/theme";

interface WindowState {
  id: DesktopAppId;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  defaultPos: { x: number; y: number };
  widthClass: string;
}

const INITIAL_WINDOWS: Record<DesktopAppId, WindowState> = {
  terminal: {
    id: "terminal",
    title: "terminal.sh",
    isOpen: true,
    isMinimized: false,
    isMaximized: false,
    zIndex: 12,
    defaultPos: { x: 40, y: 36 },
    widthClass: "w-[540px]",
  },
  projects: {
    id: "projects",
    title: "projects/ — Security Tooling",
    isOpen: true,
    isMinimized: false,
    isMaximized: false,
    zIndex: 11,
    defaultPos: { x: 320, y: 74 },
    widthClass: "w-[560px]",
  },
  game: {
    id: "game",
    title: "packet_defender.exe",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 10,
    defaultPos: { x: 140, y: 48 },
    widthClass: "w-[660px]",
  },
  about: {
    id: "about",
    title: "about_me.md",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 10,
    defaultPos: { x: 120, y: 72 },
    widthClass: "w-[520px]",
  },
  certs: {
    id: "certs",
    title: "certs.txt",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 10,
    defaultPos: { x: 200, y: 88 },
    widthClass: "w-[500px]",
  },
  contact: {
    id: "contact",
    title: "contact.vcf",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 10,
    defaultPos: { x: 260, y: 100 },
    widthClass: "w-[420px]",
  },
};

const DESKTOP_ICONS: { id: DesktopAppId; label: string; glyph: string }[] = [
  { id: "terminal", label: "terminal.sh", glyph: ">_" },
  { id: "projects", label: "projects/", glyph: "[]" },
  { id: "game", label: "packet_defender", glyph: "<>" },
  { id: "about", label: "about_me.md", glyph: "#" },
  { id: "certs", label: "certs.txt", glyph: "*" },
  { id: "contact", label: "contact.vcf", glyph: "@" },
];

function TerminalApp({
  onLaunchApp,
  onExitOS,
}: {
  onLaunchApp: (app: DesktopAppId) => void;
  onExitOS: () => void;
}) {
  const router = useRouter();
  const [history, setHistory] = useState<string[]>([
    "bhavishya-os v2.5 (workbench kernel)",
    "Type 'help' for commands, 'play' for Packet Defender, 'flags' for secrets, or 'exit'.",
  ]);
  const [input, setInput] = useState("");
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [histCursor, setHistCursor] = useState(-1);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const runCommand = (raw: string) => {
    const cmd = raw.trim();
    const lower = cmd.toLowerCase();
    if (!cmd) return;

    setCmdHistory((prev) => [cmd, ...prev.slice(0, 29)]);
    setHistCursor(-1);

    const out: string[] = [`$ ${cmd}`];

    if (lower === "help") {
      out.push(
        "  whoami         — show bio & origin story",
        "  ls             — list workbench apps",
        "  projects       — open projects/ explorer",
        "  certs          — open certs.txt",
        "  play           — launch packet_defender.exe",
        "  flags          — show CTF secret progress",
        "  flag           — decode hidden source flag",
        "  theme <name>   — workbench | paper | phosphor",
        "  scan           — quick telemetry snapshot",
        "  tardis         — materialize somewhere off the clock",
        "  clear          — clear terminal",
        "  exit           — return to editorial view"
      );
    } else if (lower === "whoami") {
      out.push(
        "Bhavishya Tyagi — M.Tech CSE @ UPES · CEH v12",
        "Malware analysis, adversary emulation, and Python security tooling.",
        "Opening about_me.md..."
      );
      onLaunchApp("about");
    } else if (lower === "ls") {
      out.push("about_me.md   projects/   terminal.sh   packet_defender.exe   certs.txt   contact.vcf");
    } else if (lower === "projects" || lower === "ls projects") {
      out.push("Opening projects/...");
      onLaunchApp("projects");
    } else if (lower === "certs" || lower === "cat certs.txt") {
      out.push("Opening certs.txt...");
      onLaunchApp("certs");
    } else if (lower === "contact") {
      out.push("Opening contact.vcf...");
      onLaunchApp("contact");
    } else if (lower === "play" || lower === "packet_defender" || lower === "game") {
      out.push("Launching packet_defender.exe...");
      onLaunchApp("game");
    } else if (lower === "flags" || lower === "secrets") {
      const current = getUnlockedSecrets();
      out.push(`Secrets unlocked: ${current.length}/${SECRETS.length}`);
      SECRETS.forEach((s) => {
        out.push(`  [${current.includes(s.id) ? "x" : " "}] ${s.title} — ${s.hint}`);
      });
    } else if (lower === "flag") {
      unlockSecret("flag");
      out.push(
        "Decoded: flag{c0ns0l3_w4rr10r_0x2a}",
        "Also check /robots.txt and /.well-known/security.txt"
      );
    } else if (lower.startsWith("theme ")) {
      const arg = lower.replace("theme ", "").trim() as ThemeName;
      if (arg === "workbench" || arg === "paper" || arg === "phosphor") {
        applyTheme(arg);
        out.push(`[OK] Theme switched to ${arg}`);
      } else {
        out.push("Usage: theme <workbench|paper|phosphor>");
      }
    } else if (lower === "scan") {
      out.push(
        "[OK] Malware Scanner: 9 modules | 96.8K+ hashes",
        "[OK] RedScan: 80+ Nmap profiles | FastAPI + PID/AIMD",
        "[OK] FUDMal: 9 MITRE ATT&CK emulation tabs"
      );
    } else if (lower === "tardis") {
      out.push("Locking coordinates 51.4921° N, 0.1929° W... stepping inside.");
      setTimeout(() => {
        onExitOS();
        router.push("/hobbies");
      }, 450);
    } else if (lower === "clear") {
      setHistory([]);
      return;
    } else if (lower === "exit") {
      onExitOS();
      return;
    } else {
      out.push(`command not found: ${cmd}. Try 'help'.`);
    }

    setHistory((prev) => [...prev, ...out]);
  };

  return (
    <div className="bg-[var(--bg)] font-mono text-xs p-3 h-72 flex flex-col">
      <div className="flex-1 overflow-y-auto space-y-1 pr-1">
        {history.map((line, i) => (
          <div
            key={i}
            className={
              line.startsWith("$ ")
                ? "text-[var(--accent)]"
                : line.startsWith("[OK]")
                  ? "text-[var(--signal)]"
                  : "text-[var(--fg)]/90 whitespace-pre-wrap"
            }
          >
            {line}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          runCommand(input);
          setInput("");
        }}
        className="flex items-center gap-2 pt-2 mt-2 border-t border-[var(--border)]"
      >
        <span className="text-[var(--signal)]">hanu@workbench:~$</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "ArrowUp" && cmdHistory.length) {
              e.preventDefault();
              const next = Math.min(histCursor + 1, cmdHistory.length - 1);
              setHistCursor(next);
              setInput(cmdHistory[next]);
            } else if (e.key === "ArrowDown") {
              e.preventDefault();
              const next = histCursor - 1;
              if (next < 0) {
                setHistCursor(-1);
                setInput("");
              } else {
                setHistCursor(next);
                setInput(cmdHistory[next]);
              }
            }
          }}
          placeholder="type 'help', 'play', or 'flags'..."
          className="flex-1 bg-transparent text-[var(--fg)] placeholder:text-[var(--muted)] focus:outline-none"
        />
      </form>
    </div>
  );
}

function DraggableWindow({
  win,
  isMobile,
  constraintsRef,
  viewportWidth,
  onFocus,
  onClose,
  onMinimize,
  onToggleMaximize,
  children,
}: {
  win: WindowState;
  isMobile: boolean;
  constraintsRef: React.RefObject<HTMLDivElement | null>;
  viewportWidth: number;
  onFocus: () => void;
  onClose: () => void;
  onMinimize: () => void;
  onToggleMaximize: () => void;
  children: React.ReactNode;
}) {
  const dragControls = useDragControls();
  const fullBounds = isMobile || win.isMaximized;

  const safeLeft = Math.max(12, Math.min(win.defaultPos.x, Math.max(12, viewportWidth - 460)));

  return (
    <motion.div
      drag={!fullBounds}
      dragListener={false}
      dragControls={dragControls}
      dragMomentum={false}
      dragConstraints={constraintsRef}
      initial={{ opacity: 0, scale: 0.96, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: 8 }}
      transition={{ duration: 0.16, ease: "easeOut" }}
      onPointerDown={onFocus}
      style={{
        zIndex: win.zIndex,
        ...(fullBounds
          ? { inset: isMobile ? "8px" : "12px", width: "auto", position: "absolute" as const }
          : { left: safeLeft, top: win.defaultPos.y, position: "absolute" as const }),
      }}
      className={`${
        fullBounds ? "" : `${win.widthClass} max-w-[calc(100vw-24px)]`
      } rounded-lg bg-[var(--surface)] border border-[var(--border-strong)] shadow-2xl overflow-hidden flex flex-col`}
    >
      {/* Titlebar */}
      <div
        onPointerDown={(e) => {
          onFocus();
          if (!fullBounds) {
            dragControls.start(e);
          }
        }}
        className={`h-9 px-3 bg-[var(--surface-elevated)] border-b border-[var(--border)] flex items-center justify-between select-none ${
          fullBounds ? "" : "cursor-grab active:cursor-grabbing"
        }`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            aria-label={`Close ${win.title}`}
            className="w-3 h-3 rounded-full bg-[#ef4444]/85 hover:bg-[#ef4444] shrink-0"
          />
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onMinimize();
            }}
            aria-label={`Minimize ${win.title}`}
            className="w-3 h-3 rounded-full bg-[#e5a93c]/85 hover:bg-[#e5a93c] shrink-0"
          />
          {!isMobile && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleMaximize();
              }}
              aria-label={`Maximize ${win.title}`}
              className="w-3 h-3 rounded-full bg-[#34d399]/85 hover:bg-[#34d399] shrink-0"
            />
          )}
          <span className="ml-2 font-mono text-xs text-[var(--fg)] truncate">{win.title}</span>
        </div>
        <span className="font-mono text-[10px] text-[var(--muted)] hidden sm:inline">
          {fullBounds ? "focused" : "drag"}
        </span>
      </div>

      {/* Window Content */}
      <div className={fullBounds ? "flex-1 overflow-y-auto" : "max-h-[70vh] overflow-y-auto"}>
        {children}
      </div>
    </motion.div>
  );
}

export default function DesktopOS() {
  const { isDesktopOpen, initialApp, closeDesktop } = useDesktop();
  const [windows, setWindows] = useState<Record<DesktopAppId, WindowState>>(INITIAL_WINDOWS);
  const topZRef = useRef(20);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [clock, setClock] = useState("");
  const [viewportWidth, setViewportWidth] = useState(1280);
  const [unlocked, setUnlocked] = useState<SecretId[]>([]);
  const desktopAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateSize = () => setViewportWidth(window.innerWidth);
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  useEffect(() => {
    setUnlocked(getUnlockedSecrets());
    const onSecretsUpdated = (e: Event) => {
      const detail = (e as CustomEvent<{ unlocked: SecretId[] }>).detail;
      if (detail?.unlocked) setUnlocked(detail.unlocked);
    };
    window.addEventListener("secrets-updated", onSecretsUpdated);
    return () => window.removeEventListener("secrets-updated", onSecretsUpdated);
  }, []);

  useEffect(() => {
    const updateClock = () => {
      setClock(
        new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      );
    };
    updateClock();
    const id = setInterval(updateClock, 15000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!isDesktopOpen || !initialApp) return;
    topZRef.current += 1;
    const nextZ = topZRef.current;
    setWindows((prev) => ({
      ...prev,
      [initialApp]: {
        ...prev[initialApp],
        isOpen: true,
        isMinimized: false,
        zIndex: nextZ,
      },
    }));
  }, [initialApp, isDesktopOpen]);

  useEffect(() => {
    if (!isDesktopOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.defaultPrevented) return;
      if (document.querySelector('[data-overlay-top="true"]')) return;
      if (e.key === "Escape") closeDesktop();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closeDesktop, isDesktopOpen]);

  const isMobile = viewportWidth < 768;

  const focusOrOpen = (id: DesktopAppId) => {
    topZRef.current += 1;
    const nextZ = topZRef.current;
    setWindows((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        isOpen: true,
        isMinimized: false,
        zIndex: nextZ,
      },
    }));
  };

  const closeWindow = (id: DesktopAppId) => {
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], isOpen: false, isMaximized: false },
    }));
  };

  const minimizeWindow = (id: DesktopAppId) => {
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], isMinimized: true },
    }));
  };

  const toggleMaximize = (id: DesktopAppId) => {
    topZRef.current += 1;
    const nextZ = topZRef.current;
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], isMaximized: !prev[id].isMaximized, zIndex: nextZ },
    }));
  };

  const renderAppBody = (id: DesktopAppId) => {
    switch (id) {
      case "terminal":
        return <TerminalApp onLaunchApp={focusOrOpen} onExitOS={closeDesktop} />;
      case "game":
        return (
          <div className="p-3">
            <PacketGame compact />
          </div>
        );
      case "projects":
        return (
          <div className="p-4 space-y-3 text-sm">
            {PROJECTS.map((p) => (
              <div key={p.title} className="p-3 rounded bg-[var(--bg)] border border-[var(--border)]">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <strong className="heading-font text-[var(--fg)]">{p.title}</strong>
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-xs text-[var(--accent)] hover:underline"
                  >
                    GitHub ↗
                  </a>
                </div>
                <p className="text-xs text-[var(--muted)] mb-2">{p.description}</p>
                <div className="font-mono text-[11px] text-[var(--signal)]">{p.tech}</div>
              </div>
            ))}
          </div>
        );
      case "about":
        return (
          <div className="p-5 space-y-4 text-sm text-[var(--muted)] leading-relaxed">
            <div className="font-mono text-xs text-[var(--accent)]">Bhavishya Tyagi · Dehradun, IN</div>
            <p className="text-[var(--fg)]">
              23-year-old security engineer pursuing M.Tech CSE at UPES (8.66 CGPA) after B.Tech at GEHU (8.02 CGPA).
            </p>
            <p>
              Started in 8th grade modding offline LAN games to mess with friends—and eventually channeled that curiosity into ethical hacking, malware analysis, and Python automation.
            </p>
            <div className="border-t border-[var(--border)] pt-3 space-y-2">
              <div className="font-mono text-xs text-[var(--fg)]">Recent Experience</div>
              {EXPERIENCE.map((exp) => (
                <div key={exp.company} className="text-xs">
                  <span className="text-[var(--fg)] font-medium">{exp.role}</span> · {exp.company} ({exp.period})
                </div>
              ))}
            </div>
          </div>
        );
      case "certs":
        return (
          <div className="p-5 space-y-4 text-sm">
            <div>
              <div className="font-mono text-xs text-[var(--accent)] mb-2">Active Certifications</div>
              <ul className="space-y-1.5 text-xs text-[var(--fg)]">
                {CERTIFICATIONS.map((c) => (
                  <li key={c}>› {c}</li>
                ))}
              </ul>
            </div>
            <div className="border-t border-[var(--border)] pt-3">
              <div className="font-mono text-xs text-[var(--signal)] mb-2">Education</div>
              <ul className="space-y-1.5 text-xs text-[var(--muted)]">
                {EDUCATION.map((ed) => (
                  <li key={ed.degree}>
                    <strong className="text-[var(--fg)]">{ed.degree}</strong> — {ed.institute} ({ed.score})
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );
      case "contact":
        return (
          <div className="p-5 space-y-3 text-sm">
            <p className="text-xs text-[var(--muted)]">
              Reach out for cybersecurity research, pentesting, or security engineering roles.
            </p>
            <div className="flex items-center justify-between p-2.5 rounded bg-[var(--bg)] border border-[var(--border)] font-mono text-xs">
              <span>hanutyagi9@gmail.com</span>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText("hanutyagi9@gmail.com");
                  setCopiedEmail(true);
                  setTimeout(() => setCopiedEmail(false), 1500);
                }}
                className="text-[var(--accent)] hover:underline"
              >
                {copiedEmail ? "Copied!" : "Copy"}
              </button>
            </div>
            <div className="flex flex-wrap gap-3 font-mono text-xs pt-1">
              <a href="https://github.com/HanuTyagi" target="_blank" rel="noreferrer" className="editorial-link">
                GitHub
              </a>
              <a href="https://tryhackme.com/p/BhavishyaTyagi" target="_blank" rel="noreferrer" className="editorial-link">
                TryHackMe
              </a>
              <a href="https://www.linkedin.com/in/Bhavishya-Hanu/" target="_blank" rel="noreferrer" className="editorial-link">
                LinkedIn
              </a>
            </div>
          </div>
        );
    }
  };

  // On mobile, display only the highest-zIndex active window so it acts like a clean mobile OS switcher
  const activeWindows = Object.values(windows).filter((w) => w.isOpen && !w.isMinimized);
  const topMobileWindow = activeWindows.sort((a, b) => b.zIndex - a.zIndex)[0];

  return (
    <AnimatePresence>
      {isDesktopOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="fixed inset-0 z-[90] bg-[var(--bg)] flex flex-col overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Bhavishya Workbench Desktop OS"
        >
          {/* Top OS Bar */}
          <div className="h-10 px-4 border-b border-[var(--border)] bg-[var(--surface)] flex items-center justify-between text-xs font-mono shrink-0">
            <div className="flex items-center gap-3">
              <span className="inline-block w-2 h-2 rounded-full bg-[var(--signal)]" />
              <span className="text-[var(--fg)] font-semibold">bhavishya-os</span>
              <span className="hidden sm:inline text-[var(--muted)]">
                · Flags {unlocked.length}/{SECRETS.length}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[var(--muted)] tabular-nums">{clock}</span>
              <button
                type="button"
                onClick={closeDesktop}
                className="px-2.5 py-1 rounded border border-[var(--border-strong)] text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
              >
                Exit OS
              </button>
            </div>
          </div>

          {/* Desktop Workspace */}
          <div
            ref={desktopAreaRef}
            className="relative flex-1 overflow-hidden p-4 sm:p-6"
            style={{
              backgroundImage: "radial-gradient(rgba(147, 154, 166, 0.14) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          >
            {/* Desktop Icons Grid */}
            <div className="grid grid-cols-3 sm:grid-cols-1 gap-3 w-full sm:w-28 relative z-0">
              {DESKTOP_ICONS.map((icon) => (
                <button
                  key={icon.id}
                  type="button"
                  onClick={() => focusOrOpen(icon.id)}
                  className="flex flex-col items-center justify-center gap-1.5 p-2.5 rounded-lg hover:bg-[var(--surface)]/80 border border-transparent hover:border-[var(--border)] transition-colors text-center group"
                >
                  <div className="w-11 h-11 rounded-lg bg-[var(--surface)] border border-[var(--border-strong)] group-hover:border-[var(--accent)] flex items-center justify-center font-mono text-sm text-[var(--accent)]">
                    {icon.glyph}
                  </div>
                  <span className="font-mono text-[11px] text-[var(--fg)] truncate max-w-[92px]">
                    {icon.label}
                  </span>
                </button>
              ))}
            </div>

            {/* Active Windows */}
            <AnimatePresence>
              {(isMobile ? (topMobileWindow ? [topMobileWindow] : []) : activeWindows).map((win) => (
                <DraggableWindow
                  key={win.id}
                  win={win}
                  isMobile={isMobile}
                  viewportWidth={viewportWidth}
                  constraintsRef={desktopAreaRef}
                  onFocus={() => focusOrOpen(win.id)}
                  onClose={() => closeWindow(win.id)}
                  onMinimize={() => minimizeWindow(win.id)}
                  onToggleMaximize={() => toggleMaximize(win.id)}
                >
                  {renderAppBody(win.id)}
                </DraggableWindow>
              ))}
            </AnimatePresence>
          </div>

          {/* Bottom Dock */}
          <div className="h-14 px-3 border-t border-[var(--border)] bg-[var(--surface)]/95 flex items-center justify-center gap-1.5 sm:gap-2 shrink-0 overflow-x-auto">
            {DESKTOP_ICONS.map((icon) => {
              const win = windows[icon.id];
              return (
                <motion.button
                  key={icon.id}
                  type="button"
                  whileHover={{ y: -2, scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => focusOrOpen(icon.id)}
                  title={icon.label}
                  className={`relative px-2.5 sm:px-3 py-1.5 rounded-md border font-mono text-xs shrink-0 transition-colors ${
                    win.isOpen && !win.isMinimized
                      ? "bg-[var(--surface-elevated)] border-[var(--accent)] text-[var(--fg)]"
                      : "bg-[var(--bg)] border-[var(--border)] text-[var(--muted)] hover:text-[var(--fg)]"
                  }`}
                >
                  <span className="hidden md:inline">{icon.label}</span>
                  <span className="md:hidden">{icon.glyph}</span>
                  {win.isOpen && (
                    <span
                      className={`absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full ${
                        win.isMinimized ? "bg-[var(--muted)]" : "bg-[var(--accent)]"
                      }`}
                    />
                  )}
                </motion.button>
              );
            })}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
