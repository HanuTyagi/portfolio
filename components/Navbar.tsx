"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { useTripleTap } from "@/hooks/useTripleTap";
import { useDesktop } from "@/components/DesktopContext";
import { unlockSecret } from "@/lib/secrets";
import { applyTheme, getStoredTheme, THEMES, type ThemeName } from "@/lib/theme";

const NAV_ITEMS = [
  { label: "Projects", href: "/#projects" },
  { label: "Skills", href: "/#skills" },
  { label: "Experience", href: "/#experience" },
  { label: "Lab", href: "/#lab" },
  { label: "About", href: "/about" },
  { label: "Arsenal", href: "/arsenal" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { openDesktop } = useDesktop();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 280, damping: 32, restDelta: 0.001 });

  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeName>("workbench");

  useEffect(() => {
    setTheme(getStoredTheme());
    const onThemeUpdated = (e: Event) => {
      const detail = (e as CustomEvent<ThemeName>).detail;
      if (detail) setTheme(detail);
    };
    window.addEventListener("theme-updated", onThemeUpdated);
    return () => window.removeEventListener("theme-updated", onThemeUpdated);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const cycleTheme = () => {
    const idx = THEMES.findIndex((t) => t.id === theme);
    const next = THEMES[(idx + 1) % THEMES.length].id;
    setTheme(next);
    applyTheme(next);
  };

  const currentThemeObj = THEMES.find((t) => t.id === theme) ?? THEMES[0];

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

  const openPalette = () => {
    setMobileOpen(false);
    window.dispatchEvent(new CustomEvent("open-command-palette"));
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/92 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-5 md:px-8 h-14 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          {pathname === "/" ? (
            <button
              type="button"
              onClick={handleTap}
              title="Bhavishya Tyagi (triple-tap for whoami)"
              className="heading-font font-bold text-base tracking-tight text-[var(--fg)] hover:text-[var(--accent)] transition-colors select-none text-left truncate"
            >
              Bhavishya Tyagi
            </button>
          ) : (
            <Link
              href="/"
              className="heading-font font-bold text-base tracking-tight text-[var(--fg)] hover:text-[var(--accent)] transition-colors truncate"
            >
              Bhavishya Tyagi
            </Link>
          )}
          <span className="hidden sm:inline-block text-xs font-mono text-[var(--muted)] border border-[var(--border)] rounded px-1.5 py-0.5">
            CEH v12
          </span>
        </div>

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-6 text-sm">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`transition-colors ${
                  isActive
                    ? "text-[var(--accent)] font-medium"
                    : "text-[var(--muted)] hover:text-[var(--fg)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={cycleTheme}
            title={`Theme: ${currentThemeObj.label} (click to switch)`}
            aria-label={`Switch theme (current: ${currentThemeObj.label})`}
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-mono text-[var(--muted)] hover:text-[var(--fg)] bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--border-strong)] rounded transition-colors"
          >
            <span>{currentThemeObj.short}</span>
          </button>

          <button
            type="button"
            onClick={() => openDesktop()}
            title="Launch interactive desktop (Alt+D)"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-mono text-[var(--fg)] bg-[var(--surface)] border border-[var(--border-strong)] hover:border-[var(--accent)] hover:text-[var(--accent)] rounded transition-colors"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--signal)]" aria-hidden="true" />
            <span className="hidden xs:inline sm:inline">Desktop OS</span>
            <span className="sm:hidden">OS</span>
          </button>

          <button
            type="button"
            onClick={openPalette}
            aria-label="Open command palette"
            className="hidden md:inline-flex items-center gap-2 px-2.5 py-1.5 text-xs font-mono text-[var(--muted)] hover:text-[var(--fg)] bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--border-strong)] rounded transition-colors"
          >
            <span>Command</span>
            <kbd className="px-1.5 py-0.5 text-[11px] bg-[var(--bg)] border border-[var(--border)] rounded text-[var(--fg)]">
              Ctrl K
            </kbd>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="lg:hidden inline-flex items-center justify-center w-9 h-8 text-xs font-mono text-[var(--fg)] bg-[var(--surface)] border border-[var(--border)] rounded hover:border-[var(--border-strong)]"
          >
            {mobileOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="lg:hidden overflow-hidden border-t border-[var(--border)] bg-[var(--surface)]"
          >
            <nav aria-label="Mobile" className="px-5 py-4 flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`px-3 py-2.5 rounded text-sm transition-colors ${
                      isActive
                        ? "bg-[var(--surface-elevated)] text-[var(--accent)] font-medium"
                        : "text-[var(--fg)] hover:bg-[var(--surface-elevated)]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <div className="mt-3 pt-3 border-t border-[var(--border)] flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={cycleTheme}
                  className="px-3 py-2 rounded text-xs font-mono bg-[var(--bg)] border border-[var(--border)] text-[var(--fg)]"
                >
                  Theme: {currentThemeObj.label}
                </button>
                <button
                  type="button"
                  onClick={openPalette}
                  className="px-3 py-2 rounded text-xs font-mono bg-[var(--bg)] border border-[var(--border)] text-[var(--fg)]"
                >
                  Command Palette
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll Progress Hairline */}
      <motion.div
        style={{ scaleX }}
        className="h-[2px] bg-[var(--accent)] origin-left"
        aria-hidden="true"
      />
    </header>
  );
}
