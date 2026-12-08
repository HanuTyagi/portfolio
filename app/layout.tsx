import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";
import KonamiCode from "@/components/KonamiCode";
import CommandPalette from "@/components/CommandPalette";
import AmbientGrid from "@/components/AmbientGrid";
import DesktopOS from "@/components/DesktopOS";
import SecretToast from "@/components/SecretToast";
import { DesktopProvider } from "@/components/DesktopContext";
import { Analytics } from "@vercel/analytics/next";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-display",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://bhavishyatyagi.dev"),
  title: {
    default: "Bhavishya Tyagi — Security Researcher & Engineer",
    template: "%s — Bhavishya Tyagi",
  },
  description:
    "Portfolio of Bhavishya Tyagi — M.Tech CSE at UPES, CEH v12, malware analysis, adversary emulation, and network security tooling.",
  keywords: [
    "Bhavishya Tyagi",
    "Cybersecurity",
    "Penetration Testing",
    "Malware Analysis",
    "CEH v12",
    "Security Engineer",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Bhavishya Tyagi — Security Researcher & Engineer",
    description:
      "Malware analysis, adversary emulation, and Python security tooling. M.Tech CSE at UPES · CEH v12.",
    siteName: "Bhavishya Tyagi",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bhavishya Tyagi — Security Researcher & Engineer",
    description:
      "Malware analysis, adversary emulation, and Python security tooling. M.Tech CSE at UPES · CEH v12.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var t = localStorage.getItem("bt_theme_v1");
                  if (t === "paper" || t === "phosphor" || t === "workbench") {
                    document.documentElement.setAttribute("data-theme", t);
                    document.documentElement.style.colorScheme = t === "paper" ? "light" : "dark";
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className={`${spaceGrotesk.variable} ${jakarta.variable} ${jetbrainsMono.variable} antialiased`}>
        <DesktopProvider>
          <AmbientGrid />
          <KonamiCode />
          <CommandPalette />
          <DesktopOS />
          <SecretToast />
          <div className="relative z-10">{children}</div>
        </DesktopProvider>
        <Analytics />
        <script
          dangerouslySetInnerHTML={{
            __html: `
            console.log("%c// bhavishya.dev — workbench", "color: #e5a93c; font-weight: bold; font-size: 14px;");
            console.log("%cLooking under the hood? Good habit.", "color: #edeae4;");
            console.log("%cPress Alt+D for Desktop OS or Ctrl+K for the command palette. Try: play, flags, theme paper, tardis, or flag.", "color: #34d399;");
            console.log("%cOr check /robots.txt, /.well-known/security.txt, or the Konami code (↑↑↓↓←→←→BA).", "color: #939aa6; font-size: 11px;");
          `,
          }}
        />
      </body>
    </html>
  );
}
