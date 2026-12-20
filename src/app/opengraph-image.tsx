import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/lib/site";

export const alt = "Assetto Corsa Tools — CSP & Pure FPS Optimizer, VR OpenXR & FFB Guide";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        padding: 76,
        color: "#fafafa",
        backgroundColor: "#0c0a0b",
        justifyContent: "space-between",
        borderLeft: "22px solid #dc2626",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", color: "#eab308", fontSize: 28, letterSpacing: 4, fontWeight: 700 }}>
        CSP · PURE · OPENXR · STEAM APP 244210
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: -3 }}>{SITE_CONFIG.name}</div>
        <div style={{ color: "#d4d4d8", fontSize: 36 }}>
          CSP &amp; Pure FPS Optimizer · Crash Troubleshooter · VR &amp; FFB Presets
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", fontSize: 28, color: "#a1a1aa" }}>
        assettocorsatools.com
        <div style={{ display: "flex", marginLeft: 32, flexGrow: 1, height: 3, backgroundColor: "#dc2626" }} />
        {[0, 1, 2, 3, 4].map((i) => (
          <div
            key={i}
            style={{
              width: 14,
              height: 34,
              marginLeft: 10,
              backgroundColor: i % 2 === 0 ? "#ef4444" : "#eab308",
              transform: "skewX(-20deg)",
            }}
          />
        ))}
      </div>
    </div>,
    size
  );
}
