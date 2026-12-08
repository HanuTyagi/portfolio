"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

export type DesktopAppId =
  | "terminal"
  | "projects"
  | "about"
  | "certs"
  | "game"
  | "contact";

interface DesktopContextValue {
  isDesktopOpen: boolean;
  initialApp: DesktopAppId | null;
  openDesktop: (app?: DesktopAppId) => void;
  closeDesktop: () => void;
  toggleDesktop: () => void;
}

const DesktopContext = createContext<DesktopContextValue | null>(null);

export function DesktopProvider({ children }: { children: React.ReactNode }) {
  const [isDesktopOpen, setIsDesktopOpen] = useState(false);
  const [initialApp, setInitialApp] = useState<DesktopAppId | null>(null);

  const openDesktop = useCallback((app?: DesktopAppId) => {
    setInitialApp(app ?? null);
    setIsDesktopOpen(true);
  }, []);

  const closeDesktop = useCallback(() => {
    setIsDesktopOpen(false);
  }, []);

  const toggleDesktop = useCallback(() => {
    setIsDesktopOpen((prev) => !prev);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.altKey && e.key.toLowerCase() === "d") {
        e.preventDefault();
        toggleDesktop();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggleDesktop]);

  return (
    <DesktopContext.Provider
      value={{ isDesktopOpen, initialApp, openDesktop, closeDesktop, toggleDesktop }}
    >
      {children}
    </DesktopContext.Provider>
  );
}

export function useDesktop() {
  const ctx = useContext(DesktopContext);
  if (!ctx) {
    throw new Error("useDesktop must be used inside DesktopProvider");
  }
  return ctx;
}
