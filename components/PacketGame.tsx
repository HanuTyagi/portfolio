"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { unlockSecret } from "@/lib/secrets";
import { useDesktop } from "@/components/DesktopContext";

interface Packet {
  id: number;
  lane: 0 | 1 | 2;
  x: number;
  speed: number;
  isMalicious: boolean;
  label: string;
}

const LANES = [
  { name: "PORT 80", proto: "HTTP", key: "1" },
  { name: "PORT 443", proto: "TLS", key: "2" },
  { name: "PORT 22", proto: "SSH", key: "3" },
] as const;

const MALICIOUS_PAYLOADS = [
  "' OR 1=1 --",
  "<svg onload=x>",
  "MZ..PE.trojan",
  "../../etc/passwd",
  "mimikatz.dmp",
  "SYN_FLOOD_x99",
  "eicar_test.bin",
  "eval(base64_)",
];

const SAFE_PAYLOADS = [
  "GET /health 200",
  "TLS 1.3 ACK",
  "SSH Ed25519 OK",
  "DNS AAAA query",
  "POST /metrics",
  "KeepAlive ACK",
];

const HIGH_SCORE_KEY = "bt_packet_defender_highscore";

export default function PacketGame({ compact = false }: { compact?: boolean }) {
  const { isDesktopOpen } = useDesktop();
  const isSuspended = !compact && isDesktopOpen;
  const [status, setStatus] = useState<"idle" | "playing" | "gameover">("idle");
  const [packets, setPackets] = useState<Packet[]>([]);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [integrity, setIntegrity] = useState(100);
  const [combo, setCombo] = useState(0);
  const [feedback, setFeedback] = useState<{ text: string; tone: "good" | "bad" } | null>(null);

  const packetsRef = useRef<Packet[]>([]);
  const scoreRef = useRef(0);
  const integrityRef = useRef(100);
  const comboRef = useRef(0);
  const nextIdRef = useRef(1);
  const lastSpawnRef = useRef(0);
  const feedbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(HIGH_SCORE_KEY);
      if (saved) setHighScore(Number(saved) || 0);
    } catch {
      // Ignore storage failures in restricted contexts
    }
    return () => {
      if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
    };
  }, []);

  const pushFeedback = useCallback((text: string, tone: "good" | "bad") => {
    setFeedback({ text, tone });
    if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
    feedbackTimerRef.current = setTimeout(() => setFeedback(null), 900);
  }, []);

  const updateHighScore = useCallback((candidate: number) => {
    if (candidate >= 800) {
      unlockSecret("packet");
    }
    setHighScore((prev) => {
      const next = Math.max(prev, candidate);
      if (next > prev) {
        try {
          localStorage.setItem(HIGH_SCORE_KEY, String(next));
        } catch {
          // Ignore storage failures
        }
      }
      return next;
    });
  }, []);

  const startGame = useCallback(() => {
    packetsRef.current = [];
    scoreRef.current = 0;
    integrityRef.current = 100;
    comboRef.current = 0;
    lastSpawnRef.current = performance.now();
    setPackets([]);
    setScore(0);
    setIntegrity(100);
    setCombo(0);
    setFeedback(null);
    setStatus("playing");
  }, []);

  const interceptPacket = useCallback(
    (packetId: number) => {
      if (status !== "playing") return;
      const idx = packetsRef.current.findIndex((p) => p.id === packetId);
      if (idx === -1) return;
      const target = packetsRef.current[idx];
      packetsRef.current.splice(idx, 1);
      setPackets([...packetsRef.current]);

      if (target.isMalicious) {
        const nextCombo = comboRef.current + 1;
        comboRef.current = nextCombo;
        const mult = Math.min(4, 1 + Math.floor(nextCombo / 4));
        const pts = 100 * mult;
        scoreRef.current += pts;
        setCombo(nextCombo);
        setScore(scoreRef.current);
        updateHighScore(scoreRef.current);
        pushFeedback(`Blocked ${target.label} (+${pts})`, "good");
      } else {
        comboRef.current = 0;
        integrityRef.current = Math.max(0, integrityRef.current - 15);
        setCombo(0);
        setIntegrity(integrityRef.current);
        pushFeedback(`False positive: dropped safe ${target.label} (-15%)`, "bad");
        if (integrityRef.current <= 0) {
          setStatus("gameover");
        }
      }
    },
    [pushFeedback, status, updateHighScore]
  );

  const interceptLane = useCallback(
    (lane: 0 | 1 | 2) => {
      if (status !== "playing") return;
      const lanePackets = packetsRef.current
        .filter((p) => p.lane === lane)
        .sort((a, b) => b.x - a.x);
      if (lanePackets[0]) {
        interceptPacket(lanePackets[0].id);
      }
    },
    [interceptPacket, status]
  );

  // Keyboard shortcuts: 1, 2, 3 to drop front-most packet in lane
  useEffect(() => {
    if (status !== "playing" || isSuspended) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.tagName === "INPUT" || target?.tagName === "TEXTAREA") return;
      if (e.key === "1") interceptLane(0);
      if (e.key === "2") interceptLane(1);
      if (e.key === "3") interceptLane(2);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [interceptLane, isSuspended, status]);

  // Main simulation loop
  useEffect(() => {
    if (status !== "playing" || isSuspended) return;
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const wave = 1 + Math.floor(scoreRef.current / 500);
      const spawnInterval = Math.max(580, 1450 - wave * 120);

      if (now - lastSpawnRef.current >= spawnInterval) {
        lastSpawnRef.current = now;
        const lane = Math.floor(Math.random() * 3) as 0 | 1 | 2;
        const isMalicious = Math.random() < 0.56;
        const pool = isMalicious ? MALICIOUS_PAYLOADS : SAFE_PAYLOADS;
        const label = pool[Math.floor(Math.random() * pool.length)];
        const baseSpeed = 16 + wave * 2.4 + Math.random() * 5;
        packetsRef.current.push({
          id: nextIdRef.current++,
          lane,
          x: 2,
          speed: baseSpeed,
          isMalicious,
          label,
        });
      }

      const survivors: Packet[] = [];
      let hitEnd = false;

      for (const pkt of packetsRef.current) {
        pkt.x += pkt.speed * dt;
        if (pkt.x >= 91) {
          hitEnd = true;
          if (pkt.isMalicious) {
            comboRef.current = 0;
            integrityRef.current = Math.max(0, integrityRef.current - 25);
            pushFeedback(`Breach: ${pkt.label} reached core (-25%)`, "bad");
          } else {
            scoreRef.current += 25;
            updateHighScore(scoreRef.current);
          }
        } else {
          survivors.push(pkt);
        }
      }

      packetsRef.current = survivors;
      setPackets([...survivors]);

      if (hitEnd) {
        setCombo(comboRef.current);
        setScore(scoreRef.current);
        setIntegrity(integrityRef.current);
        if (integrityRef.current <= 0) {
          setStatus("gameover");
          return;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [pushFeedback, status, updateHighScore]);

  const wave = 1 + Math.floor(score / 500);

  return (
    <div className={`bg-[var(--bg)] border border-[var(--border)] rounded-lg ${compact ? "p-3" : "p-5"}`}>
      {/* HUD */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-3 border-b border-[var(--border)] font-mono text-xs">
        <div className="flex items-center gap-4 tabular-nums">
          <span>
            SCORE <strong className="text-[var(--accent)]">{score}</strong>
          </span>
          <span>
            BEST <strong className="text-[var(--fg)]">{highScore}</strong>
          </span>
          <span>
            WAVE <strong className="text-[var(--fg)]">{wave}</strong>
          </span>
          {combo > 1 && (
            <span className="text-[var(--signal)]">
              {combo}x COMBO
            </span>
          )}
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-[var(--muted)]">SHIELD</span>
            <div className="w-20 h-2 bg-[var(--surface)] border border-[var(--border)] rounded overflow-hidden">
              <div
                className={`h-full transition-all duration-200 ${
                  integrity > 50
                    ? "bg-[var(--signal)]"
                    : integrity > 25
                      ? "bg-[var(--accent)]"
                      : "bg-[var(--danger)]"
                }`}
                style={{ width: `${integrity}%` }}
              />
            </div>
            <span className="tabular-nums text-[var(--fg)]">{integrity}%</span>
          </div>

          {status === "playing" && (
            <button
              type="button"
              onClick={startGame}
              className="px-2 py-1 border border-[var(--border-strong)] rounded text-[var(--muted)] hover:text-[var(--fg)]"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Feedback Banner */}
      <div className="h-6 mb-2 flex items-center justify-between font-mono text-xs">
        <AnimatePresence mode="wait">
          {feedback ? (
            <motion.span
              key={feedback.text}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={feedback.tone === "good" ? "text-[var(--signal)]" : "text-[var(--danger)]"}
            >
              {feedback.text}
            </motion.span>
          ) : (
            <span className="text-[var(--muted)]">
              Drop malicious packets (amber/red). Let safe traffic (green) pass. Keys 1 / 2 / 3 or click.
            </span>
          )}
        </AnimatePresence>

        {score >= 800 && (
          <span className="text-[var(--accent)] font-mono text-[11px] border border-[var(--accent)]/40 px-1.5 py-0.5 rounded">
            flag&#123;p4ck3t_d3f3nd3r_42&#125;
          </span>
        )}
      </div>

      {/* Game Stage */}
      <div className="relative space-y-2.5 select-none">
        {LANES.map((lane, laneIdx) => {
          const typedLane = laneIdx as 0 | 1 | 2;
          const lanePackets = packets.filter((p) => p.lane === typedLane);
          return (
            <div
              key={lane.name}
              className="relative h-14 rounded bg-[var(--surface)] border border-[var(--border)] overflow-hidden flex items-center"
            >
              {/* Lane label */}
              <button
                type="button"
                onClick={() => interceptLane(typedLane)}
                disabled={status !== "playing"}
                title={`Press ${lane.key} to drop leading packet in ${lane.name}`}
                className="relative z-10 h-full px-2.5 bg-[var(--surface-elevated)] border-r border-[var(--border)] text-left font-mono text-[10px] hover:border-[var(--accent)] transition-colors shrink-0 w-24"
              >
                <div className="text-[var(--fg)] font-semibold">{lane.name}</div>
                <div className="text-[var(--muted)]">
                  [{lane.key}] {lane.proto}
                </div>
              </button>

              {/* Track */}
              <div className="relative flex-1 h-full overflow-hidden">
                {/* Packets */}
                {lanePackets.map((pkt) => (
                  <button
                    key={pkt.id}
                    type="button"
                    onClick={() => interceptPacket(pkt.id)}
                    style={{ left: `${pkt.x}%` }}
                    className={`absolute top-1/2 -translate-y-1/2 -translate-x-1/2 px-2 py-1 rounded text-[11px] font-mono whitespace-nowrap border transition-transform hover:scale-105 active:scale-95 ${
                      pkt.isMalicious
                        ? "bg-[var(--danger)]/15 border-[var(--danger)] text-[#fca5a5]"
                        : "bg-[var(--signal)]/12 border-[var(--signal)]/70 text-[#6ee7b7]"
                    }`}
                  >
                    {pkt.label}
                  </button>
                ))}
              </div>

              {/* Firewall Target Gate */}
              <div className="relative z-10 h-full w-3 bg-[var(--border)]/60 border-l border-[var(--border-strong)] shrink-0" />
            </div>
          );
        })}

        {/* Idle / Game Over Overlay */}
        {status !== "playing" && (
          <div className="absolute inset-0 z-20 bg-[var(--bg)]/90 backdrop-blur-[2px] rounded flex flex-col items-center justify-center p-4 text-center">
            {status === "idle" ? (
              <>
                <div className="font-mono text-xs text-[var(--accent)] mb-1">
                  packet_defender.exe
                </div>
                <h4 className="heading-font text-lg font-bold text-[var(--fg)] mb-1">
                  Triage live traffic before it hits the firewall
                </h4>
                <p className="text-xs text-[var(--muted)] max-w-md mb-4">
                  Click red malicious payloads (or press 1, 2, 3) to drop them. Allow green safe traffic through. Reach 800 pts for a flag.
                </p>
                <button type="button" onClick={startGame} className="btn-primary text-xs py-2 px-4">
                  Start Inspection
                </button>
              </>
            ) : (
              <>
                <div className="font-mono text-xs text-[var(--danger)] mb-1">
                  FIREWALL INTEGRITY DEPLETED
                </div>
                <h4 className="heading-font text-xl font-bold text-[var(--fg)] mb-1 tabular-nums">
                  Final Score: {score}
                </h4>
                <p className="text-xs text-[var(--muted)] mb-4">
                  High Score: {highScore} {score >= 800 ? "· Flag unlocked!" : "· Reach 800 pts to unlock hidden flag"}
                </p>
                <button type="button" onClick={startGame} className="btn-primary text-xs py-2 px-4">
                  Play Again
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
