import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import SecretUnlockOnMount from "@/components/SecretUnlockOnMount";

export const metadata: Metadata = {
  title: "Type 40 Console Room",
  description: "Off the clock: web novels, sci-fi, and fiction writing.",
  robots: { index: false, follow: false },
};

export default function Hobbies() {
  const currentNovels = [
    "I make games inside a mobile game?!",
    "Slime Evolution",
    "The game at carousel: a horror movie litrpg",
    "A regressor's tale of cultivation",
  ];

  const favNovels = [
    "My Vampire System",
    "Myriad Realms Gatekeeper",
    "World Apocalypse Online",
    "Shadow Slave",
    "Lord of the Mysteries",
  ];

  const currentShows = ["Stargate SG1", "The Walking Dead"];
  const favShows = ["From", "Dexter", "Doctor Who"];

  return (
    <div className="min-h-screen flex flex-col">
      <SecretUnlockOnMount id="tardis" />
      <Navbar />
      <main className="flex-1 max-w-5xl w-full mx-auto px-5 md:px-8 py-16 md:py-24">
        <Link href="/" className="text-sm font-mono text-[var(--muted)] hover:text-[var(--fg)] editorial-link">
          ← Back to home
        </Link>

        <header className="mt-8 mb-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <div className="font-mono text-xs text-[#60a5fa] mb-2">
              Type 40 Console Room · Unlocked via TARDIS
            </div>
            <h1 className="heading-font text-4xl md:text-5xl font-bold tracking-tight text-[var(--fg)] glitch-text" data-text="Off the Clock">
              Off the Clock
            </h1>
            <p className="text-[var(--muted)] mt-3">
              You stepped inside the Police Box. Here&apos;s what keeps me up when I&apos;m not debugging or pentesting.
            </p>
          </div>
          <img
            src="/tardis.png"
            alt="TARDIS"
            className="w-20 h-20 object-contain drop-shadow-[0_0_20px_rgba(59,130,246,0.45)] shrink-0"
          />
        </header>

        <section className="workbench-card rounded-lg p-6 md:p-8 mb-8 border-[#3b82f6]/30">
          <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[var(--border)] pb-4 mb-6 gap-2">
            <h2 className="heading-font text-2xl font-bold text-[var(--fg)]">Web Novels</h2>
            <div className="font-mono text-xs text-[var(--muted)] flex gap-4 tabular-nums">
              <span>READ: <strong className="text-[var(--accent)]">1,622 Books</strong></span>
              <span>RUNTIME: <strong className="text-[var(--accent)]">2,167.2 Hours</strong></span>
            </div>
          </div>

          <p className="text-[var(--muted)] mb-8 italic text-sm md:text-base">
            &ldquo;I&apos;ve been reading web novels since 12th standard, and I&apos;m hoping to write my own fiction soon.&rdquo;
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-mono text-xs text-[var(--signal)] mb-4">Currently Reading</h3>
              <ul className="space-y-2.5 text-sm text-[var(--fg)]">
                {currentNovels.map((novel) => (
                  <li key={novel} className="flex items-start gap-2.5">
                    <span className="text-[#60a5fa] font-mono">›</span>
                    <span>{novel}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs text-[var(--accent)] mb-4">All-Time Favorites</h3>
              <ul className="space-y-2.5 text-sm text-[var(--fg)]">
                {favNovels.map((novel) => (
                  <li key={novel} className="flex items-start gap-2.5">
                    <span className="text-[var(--accent)] font-mono">★</span>
                    <span>{novel}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="workbench-card rounded-lg p-6 md:p-8 border-[#3b82f6]/30">
          <h2 className="heading-font text-2xl font-bold text-[var(--fg)] border-b border-[var(--border)] pb-4 mb-6">
            Screen Time
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-mono text-xs text-[var(--signal)] mb-4">Currently Watching</h3>
              <ul className="space-y-2.5 text-sm text-[var(--fg)]">
                {currentShows.map((show) => (
                  <li key={show} className="flex items-start gap-2.5">
                    <span className="text-[#60a5fa] font-mono">›</span>
                    <span>{show}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs text-[var(--accent)] mb-4">All-Time Favorites</h3>
              <ul className="space-y-2.5 text-sm text-[var(--fg)]">
                {favShows.map((show) => (
                  <li key={show} className="flex items-start gap-2.5">
                    <span className="text-[var(--accent)] font-mono">★</span>
                    <span>{show}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
