import Link from "next/link";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import InteractiveLab from "@/components/InteractiveLab";
import Scanner from "@/components/Scanner";
import IdleProtocol from "@/components/IdleProtocol";
import TardisEgg from "@/components/TardisEgg";
import CopyEmailButton from "@/components/CopyEmailButton";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <IdleProtocol />

      <main className="flex-1">
        <Hero />
        <Stats />
        <Projects />
        <Skills />
        <Experience />
        <InteractiveLab />

        {/* Human Corner */}
        <section className="relative z-10 py-16 px-5 md:px-8 border-b border-[var(--border)] bg-[var(--surface)]/45">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="heading-font text-2xl md:text-3xl font-bold text-[var(--fg)] mb-3">
                Beyond the terminal
              </h2>
              <p className="text-[var(--muted)] leading-relaxed max-w-xl">
                I got into systems by modding offline LAN games in 8th grade just to mess with my friends. Away from keyboards, I read far too many web novels and watch classic sci-fi—if you wait around or find the right Police Box coordinates, you can step inside that archive.
              </p>
            </div>
            <div className="flex flex-wrap md:justify-end gap-3 items-center">
              <Link href="/about" className="btn-secondary">
                Read the full story (/about)
              </Link>
              <span className="font-mono text-xs text-[var(--muted)] border border-[var(--border)] rounded px-3 py-2">
                Hint: 30s idle or footer coords
              </span>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="relative z-10 py-20 px-5 md:px-8">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              <h2 className="heading-font text-3xl md:text-4xl font-bold text-[var(--fg)] mb-3">
                Let&apos;s talk security
              </h2>
              <p className="text-[var(--muted)] max-w-xl leading-relaxed">
                Open to cybersecurity research, penetration testing, and security engineering collaborations.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm font-mono">
              <div className="inline-flex items-center gap-2.5">
                <a className="editorial-link" href="mailto:hanutyagi9@gmail.com">
                  hanutyagi9@gmail.com
                </a>
                <CopyEmailButton email="hanutyagi9@gmail.com" />
              </div>
              <a className="editorial-link" href="tel:+917983475910">
                +91 79834 75910
              </a>
              <a className="editorial-link" href="https://github.com/HanuTyagi" target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a className="editorial-link" href="https://tryhackme.com/p/BhavishyaTyagi" target="_blank" rel="noreferrer">
                TryHackMe
              </a>
              <a className="editorial-link" href="https://www.linkedin.com/in/Bhavishya-Hanu/" target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-[var(--border)] bg-[var(--surface)]/55 py-8 px-5 md:px-8">
        {/* flag{c0ns0l3_w4rr10r_0x2a} */}
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs font-mono text-[var(--muted)]">
            © {new Date().getFullYear()} Bhavishya Tyagi · Built with Next.js
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <TardisEgg />
            <Scanner />
          </div>
        </div>
      </footer>
    </div>
  );
}
