import type {
  CyberStat,
  EducationItem,
  ExperienceItem,
  PortfolioStat,
  ProjectItem,
  SkillGroup,
} from "@/types/portfolio";

export const HERO_LINES = [
  "executing role_loading.sh...",
  "[OK] Core initialized.",
  "[OK] Skills loaded: Cybersecurity Professional",
  "[OK] Modules active: Malware Analysis | Pentesting",
] as const;

export const PROFILE_STATS: PortfolioStat[] = [
  {
    title: "GitHub Repositories",
    value: "11",
    icon: "github",
    description: "Open-source security tools & scripts",
    link: "https://github.com/HanuTyagi",
  },
  {
    title: "TryHackMe Rank",
    value: "Top 8%",
    icon: "terminal",
    description: "Active CTF & lab practitioner",
    link: "https://tryhackme.com/p/BhavishyaTyagi",
  },
  {
    title: "TryHackMe Rooms",
    value: "78",
    icon: "server",
    description: "Completed offensive & defensive labs",
    link: "https://tryhackme.com/p/BhavishyaTyagi",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Languages & Scripting",
    items: ["Python", "C", "C++", "Bash", "SQL", "YARA", "PHP", "HTML"],
  },
  {
    title: "Security & Analysis",
    items: [
      "Malware Analysis",
      "Digital Forensics",
      "Penetration Testing",
      "Ethical Hacking",
      "Vulnerability Analysis",
      "OSINT",
      "MITRE ATT&CK",
      "Network Reconnaissance",
      "Network Security",
      "OWASP Top 10",
      "Web LLM Attacks",
      "SQL Injection",
      "XSS",
      "CSRF",
      "Prompt Engineering",
    ],
  },
  {
    title: "Tooling & Platforms",
    items: [
      "Burp Suite",
      "Nmap",
      "Wireshark",
      "tcpdump",
      "Metasploit",
      "Suricata",
      "Splunk",
      "OpenVAS",
      "Nessus",
      "Nikto",
      "Hydra",
      "John The Ripper",
      "Bettercap",
      "BeEF",
      "GoBuster",
      "Fuff",
      "Mimikatz",
      "Curl",
      "Git/GitHub",
    ],
  },
];

export const CYBER_STATS: CyberStat[] = [
  { label: "Core Projects", value: "3" },
  { label: "Scanning Profiles Built", value: "80+" },
  { label: "Malware Hash Coverage", value: "96.8K+" },
  { label: "MITRE-Mapped Sim Tabs", value: "9" },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "M.Tech in Computer Science",
    period: "2024 – 2026",
    institute: "UPES",
    score: "CGPA: 8.66",
  },
  {
    degree: "B.Tech in Computer Science",
    period: "2020 – 2024",
    institute: "GEHU",
    score: "CGPA: 8.02",
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: "Deltaware Solution Private Limited",
    role: "Penetration Tester Intern",
    period: "May 2025 – June 2025",
    kind: "Internship",
    description:
      "Executed WiFi attack simulations to identify vulnerabilities and built aircrack-ng automation scripts for reconnaissance and exploitation workflows.",
  },
  {
    company: "Tata Cybersecurity Security Analyst Job Simulation",
    role: "Cybersecurity Analyst",
    period: "July 2025",
    kind: "Simulation",
    description:
      "Applied IAM principles and security best practices, and delivered technical documentation and stakeholder presentations.",
  },
  {
    company: "Deloitte Australia Cyber Job Simulation",
    role: "Security Operations",
    period: "June 2025",
    kind: "Simulation",
    description:
      "Performed suspicious activity triage and incident scoping on web activity logs during a simulated breach.",
  },
];

export const CERTIFICATIONS = [
  "Certified Ethical Hacker (CEH) v12 — EC-Council",
  "Google Cybersecurity Professional — Google",
  "CC Certified in Cybersecurity — ISC2",
  "Cisco Certified Network Associate (CCNA) v7 — Cisco",
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    title: "Malware Scanner",
    category: "Static Malware Detection",
    description:
      "9-module Python scanner combining signature matching, heuristics, and threat-intel enrichment behind a local cache.",
    highlights: [
      "96.8K+ known malware hash lookup backed by an SQLite cache",
      "YARA rule matching, PE header & behavior analysis, entropy checks, and fuzzy matching",
      "Archive inspection, phishing detection, and VirusTotal enrichment via CustomTkinter UI",
    ],
    tech: "Python, YARA, CustomTkinter, SQLite",
    link: "https://github.com/HanuTyagi/Malware-Scanner",
  },
  {
    title: "FUDMal",
    category: "Adversary Emulation Lab",
    description:
      "Windows-focused red/blue team training toolkit for safely demonstrating and studying evasion techniques.",
    highlights: [
      "9 MITRE ATT&CK-mapped simulation tabs for structured lab exercises",
      "Optional auto-cleanup routines to leave test VMs in a known state",
      "Packaged with PyInstaller for isolated Windows lab environments",
    ],
    tech: "Python, Tkinter, PyInstaller, MITRE ATT&CK",
    link: "https://github.com/HanuTyagi/FUDMal",
  },
  {
    title: "RedScan",
    category: "Network Intelligence Platform",
    description:
      "Unified GUI and FastAPI backend for network reconnaissance, pairing structured scan profiles with adaptive rate control.",
    highlights: [
      "80+ built-in scanning profiles with a visual command factory & conflict manager",
      "Async output parser with adaptive PID + AIMD rate control",
      "Optional API authentication and LLM-assisted scan interpretation (OpenAI/Gemini)",
    ],
    tech: "Python, FastAPI, Nmap, OpenAI/Gemini",
    link: "https://github.com/HanuTyagi/RedScan",
  },
];
