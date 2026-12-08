import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0e1013",
          color: "#edeae4",
          padding: "72px 84px",
          border: "2px solid #262b34",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "14px", fontSize: 22, color: "#34d399" }}>
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: 9999,
              backgroundColor: "#34d399",
            }}
          />
          <span>M.Tech CSE at UPES · CEH v12</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div style={{ fontSize: 78, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.05 }}>
            Bhavishya Tyagi
          </div>
          <div style={{ fontSize: 32, color: "#939aa6", maxWidth: 940, lineHeight: 1.35 }}>
            Security Researcher &amp; Engineer — Malware Analysis, Adversary Emulation, and Python Tooling.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #262b34",
            paddingTop: "28px",
            fontSize: 22,
            color: "#e5a93c",
          }}
        >
          <span>github.com/HanuTyagi</span>
          <span>TryHackMe Top 8% · 78 Rooms</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
