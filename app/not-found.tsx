import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-5 py-20">
        <div className="max-w-lg w-full workbench-card rounded-lg p-8 text-center">
          <div className="font-mono text-xs text-[var(--danger)] mb-2">HTTP 404</div>
          <h1 className="heading-font text-5xl font-bold text-[var(--fg)] mb-3">
            Route not found
          </h1>
          <p className="text-sm text-[var(--muted)] mb-6 leading-relaxed">
            The requested path does not exist in this directory tree.
          </p>

          <div className="bg-[var(--bg)] border border-[var(--border)] rounded p-4 mb-8 text-left font-mono text-xs text-[var(--danger)] space-y-1">
            <div>› Tracing packet route...</div>
            <div>› Destination unreachable.</div>
          </div>

          <Link href="/" className="btn-primary text-sm">
            Return to safety
          </Link>
        </div>
      </main>
    </div>
  );
}
