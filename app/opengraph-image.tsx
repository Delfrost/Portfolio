import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Behind the Play — Anant Vijay, Game Developer & Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "65px 80px", background: "#111a14", color: "#eee9dc", fontFamily: "sans-serif", border: "16px solid #263124" }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 18, color: "#edc477", letterSpacing: 3 }}><span>DELFROST / DEVELOPER EDITION</span><span>PORTFOLIO 2026</span></div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}><span style={{ fontSize: 20, color: "#b6b5a8", letterSpacing: 5 }}>ANANT VIJAY</span><span style={{ fontSize: 100, fontWeight: 800, lineHeight: 1 }}>BEHIND THE PLAY.</span><span style={{ fontSize: 25, color: "#edc477" }}>Game Developer & Software Engineer</span></div>
      <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid #596044", paddingTop: 22, color: "#b6b5a8", fontSize: 18 }}><span>I build the systems. You live the stories.</span><span>github.com/Delfrost</span></div>
    </div>, size
  );
}
