"use client";

import { useEffect, useRef } from "react";
import { getStoredTheme, type ThemeName } from "@/lib/theme";

interface Ripple {
  x: number;
  y: number;
  radius: number;
  alpha: number;
}

function getThemeColors(theme: ThemeName) {
  if (theme === "paper") {
    return { base: "rgba(24, 26, 30, 0.08)", highlightRgb: "180, 83, 9" };
  }
  if (theme === "phosphor") {
    return { base: "rgba(110, 231, 183, 0.06)", highlightRgb: "52, 211, 153" };
  }
  return { base: "rgba(237, 234, 228, 0.045)", highlightRgb: "229, 169, 60" };
}

export default function AmbientGrid() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let colors = getThemeColors(getStoredTheme());
    const spacing = 28;
    const mouse = { x: -1000, y: -1000 };
    const ripples: Ripple[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const onMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("a, button, input, [role='button']")) return;
      ripples.push({ x: e.clientX, y: e.clientY, radius: 4, alpha: 0.45 });
    };

    const onThemeUpdated = (e: Event) => {
      const detail = (e as CustomEvent<ThemeName>).detail;
      if (detail) colors = getThemeColors(detail);
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const cols = Math.ceil(width / spacing);
      const rows = Math.ceil(height / spacing);
      const radiusLimit = 140;
      const radiusSq = radiusLimit * radiusLimit;

      for (let r = 0; r <= rows; r++) {
        const y = r * spacing;
        for (let c = 0; c <= cols; c++) {
          const x = c * spacing;
          const dx = x - mouse.x;
          const dy = y - mouse.y;
          const distSq = dx * dx + dy * dy;

          let highlight = 0;
          if (distSq < radiusSq) {
            highlight = 1 - Math.sqrt(distSq) / radiusLimit;
          }

          for (let i = 0; i < ripples.length; i++) {
            const rp = ripples[i];
            const rx = x - rp.x;
            const ry = y - rp.y;
            const dist = Math.sqrt(rx * rx + ry * ry);
            const band = Math.abs(dist - rp.radius);
            if (band < 26) {
              highlight = Math.max(highlight, (1 - band / 26) * rp.alpha * 1.4);
            }
          }

          if (highlight > 0.02) {
            ctx.fillStyle = `rgba(${colors.highlightRgb}, ${(0.08 + highlight * 0.45).toFixed(3)})`;
            const dotSize = 1.1 + highlight * 1.3;
            ctx.beginPath();
            ctx.arc(x, y, dotSize, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillStyle = colors.base;
            ctx.fillRect(x - 0.5, y - 0.5, 1, 1);
          }
        }
      }

      for (let i = ripples.length - 1; i >= 0; i--) {
        ripples[i].radius += 4.5;
        ripples[i].alpha *= 0.96;
        if (ripples[i].alpha < 0.02) {
          ripples.splice(i, 1);
        }
      }

      rafId = requestAnimationFrame(render);
    };

    resize();
    rafId = requestAnimationFrame(render);

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    window.addEventListener("click", onClick, { passive: true });
    window.addEventListener("theme-updated", onThemeUpdated);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("click", onClick);
      window.removeEventListener("theme-updated", onThemeUpdated);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
}
