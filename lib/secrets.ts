export type SecretId = "konami" | "packet" | "tardis" | "scanner" | "whoami" | "flag";

export interface SecretMeta {
  id: SecretId;
  title: string;
  hint: string;
}

export const SECRETS: SecretMeta[] = [
  {
    id: "whoami",
    title: "Curiosity Spark",
    hint: "Triple-tap Bhavishya Tyagi's name or inspect /about",
  },
  {
    id: "scanner",
    title: "Threat Hunter",
    hint: "Double-trigger Threat Scan in the footer",
  },
  {
    id: "tardis",
    title: "Time Lord",
    hint: "Unlock the Police Box (/hobbies)",
  },
  {
    id: "packet",
    title: "Packet Master",
    hint: "Score 800+ in Packet Defender",
  },
  {
    id: "konami",
    title: "Root Override",
    hint: "Enter the Konami Code anywhere",
  },
  {
    id: "flag",
    title: "Source Diver",
    hint: "Run 'flag' or check /robots.txt & security.txt",
  },
];

const STORAGE_KEY = "bt_secrets_v1";

export function getUnlockedSecrets(): SecretId[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as SecretId[]) : [];
  } catch {
    return [];
  }
}

export function unlockSecret(id: SecretId): boolean {
  if (typeof window === "undefined") return false;
  const current = getUnlockedSecrets();
  if (current.includes(id)) return false;

  const next = [...current, id];
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage failures
  }

  window.dispatchEvent(
    new CustomEvent("secrets-updated", { detail: { unlocked: next, newlyUnlocked: id } })
  );
  return true;
}
