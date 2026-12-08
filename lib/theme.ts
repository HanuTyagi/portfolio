export type ThemeName = "workbench" | "paper" | "phosphor";

export const THEMES: { id: ThemeName; label: string; short: string }[] = [
  { id: "workbench", label: "Workbench Dark", short: "Dark" },
  { id: "paper", label: "Paper Light", short: "Paper" },
  { id: "phosphor", label: "Phosphor CRT", short: "CRT" },
];

export const THEME_STORAGE_KEY = "bt_theme_v1";

export function getStoredTheme(): ThemeName {
  if (typeof window === "undefined") return "workbench";
  try {
    const val = localStorage.getItem(THEME_STORAGE_KEY);
    if (val === "workbench" || val === "paper" || val === "phosphor") {
      return val;
    }
  } catch {
    // Ignore storage errors
  }
  return "workbench";
}

export function applyTheme(theme: ThemeName) {
  if (typeof document === "undefined") return;
  document.documentElement.setAttribute("data-theme", theme);
  if (theme === "paper") {
    document.documentElement.style.colorScheme = "light";
  } else {
    document.documentElement.style.colorScheme = "dark";
  }
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Ignore storage errors
  }
  window.dispatchEvent(new CustomEvent("theme-updated", { detail: theme }));
}
