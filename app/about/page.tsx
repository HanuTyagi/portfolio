import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import SecretUnlockOnMount from "@/components/SecretUnlockOnMount";

export const metadata: Metadata = {
  title: "About (whoami)",
  description:
    "How Bhavishya Tyagi went from modding offline LAN games in 8th grade to M.Tech CSE and cybersecurity engineering.",
};

export default function About() {
  const milestones = [
    {
      period: "8th – 9th Grade",
      title: "The Genesis: LAN Games & Cheats",
      body: "Back when the internet wasn't freely available, my friends and I would play offline LAN games. I began looking for ways to best my friends using cheats and mods—not just to win, but to create funny situations and get a laugh out of their reactions. This sparked my foundational interest in programming and computer systems.",
    },
    {
      period: "High School to B.Tech",
      title: "The Shift: Choosing the Ethical Path",
      body: "As I gained access to the internet, I noticed how technical skills were often misused for scamming and illegal activities. Seeing that, I made a conscious choice to pursue the path of an ethical hacker and joined B.Tech CSE to immerse myself in systems and cybersecurity.",
    },
    {
      period: "B.Tech 3rd Year",
      title: "Certification & Tool Building",
      body: "I attempted the CEH v12 exam and passed it on my first attempt. I started applying my skills practically, developing tools like FUDMal (an adversary emulation lab) and RedScan (a network intelligence platform), while honing Python, Bash, and network protocols.",
    },
    {
      period: "M.Tech (Current)",
      title: "Mastery & Defensive Engineering",
      body: "After graduation, I chose to pursue an M.Tech at UPES to consolidate my understanding of computer science and security. Now, with experience in malware analysis, penetration testing, and Python automation, I focus on engineering defensive solutions for modern threats.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <SecretUnlockOnMount id="whoami" />
      <Navbar />
      <main className="flex-1 max-w-4xl w-full mx-auto px-5 md:px-8 py-16 md:py-24">
        <Link href="/" className="text-sm font-mono text-[var(--muted)] hover:text-[var(--fg)] editorial-link">
          ← Back to home
        </Link>

        <header className="mt-8 mb-12">
          <div className="font-mono text-xs text-[var(--accent)] mb-2">whoami</div>
          <h1 className="heading-font text-4xl md:text-5xl font-bold tracking-tight text-[var(--fg)] glitch-text" data-text="About Bhavishya">
            About Bhavishya
          </h1>
          <p className="text-lg text-[var(--muted)] leading-relaxed mt-4 max-w-2xl">
            I&apos;m Bhavishya Tyagi, 23, currently pursuing an M.Tech at UPES after completing my B.Tech from GEHU (8.02 CGPA). My work is driven by a simple curiosity: how things work, and how they break.
          </p>
        </header>

        <div className="workbench-card rounded-lg p-6 md:p-8">
          <div className="relative border-l border-[var(--border-strong)] ml-2 space-y-10">
            {milestones.map((item) => (
              <div key={item.title} className="relative pl-7">
                <span className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                <div className="font-mono text-xs text-[var(--muted)] mb-1">{item.period}</div>
                <h2 className="heading-font text-xl font-bold text-[var(--fg)] mb-2">{item.title}</h2>
                <p className="text-[var(--muted)] leading-relaxed text-sm md:text-base">{item.body}</p>
              </div>
            ))}
          </div>

          <blockquote className="mt-10 pt-8 border-t border-[var(--border)]">
            <div className="font-mono text-xs text-[var(--muted)] mb-2">Core Philosophy</div>
            <p className="heading-font text-2xl text-[var(--fg)] italic">
              &ldquo;Hackers are modern day magicians.&rdquo;
            </p>
          </blockquote>
        </div>
      </main>
    </div>
  );
}
