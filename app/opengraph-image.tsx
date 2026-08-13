import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Anant Vijay — Portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#0B0C0F",
          fontFamily: "monospace",
          position: "relative",
        }}
      >
        {/* Grid pattern overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(to right, #80808018 1px, transparent 1px), linear-gradient(to bottom, #80808018 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        {/* Accent bar top */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "4px",
            background: "linear-gradient(90deg, #818CF8 0%, #38BDF8 50%, #34D399 100%)",
          }}
        />

        {/* Content */}
        <div style={{ display: "flex", flexDirection: "column", gap: "24px", position: "relative" }}>
          {/* Tag */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: "#1B1D22",
              border: "1px solid #26282E",
              borderRadius: "999px",
              padding: "6px 16px",
              width: "fit-content",
            }}
          >
            <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#4ADE80" }} />
            <span style={{ color: "#9CA3AF", fontSize: "14px" }}>Available for roles & freelance</span>
          </div>

          {/* Name */}
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <span style={{ fontSize: "68px", fontWeight: "700", color: "#F5F5F7", lineHeight: 1.1 }}>
              Anant Vijay
            </span>
            <span style={{ fontSize: "28px", color: "#818CF8" }}>
              {"< Data Analyst · Full-Stack Engineer · Game Dev />"}
            </span>
          </div>

          {/* Credentials pills */}
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            {[
              { label: "B.Tech CSE · Parul University 2026", color: "#818CF8" },
              { label: "Incoming @ Capgemini", color: "#34D399" },
              { label: "6 Projects · 3 Domains", color: "#38BDF8" },
            ].map((pill) => (
              <div
                key={pill.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  background: "#1B1D22",
                  border: `1px solid ${pill.color}40`,
                  borderRadius: "8px",
                  padding: "8px 16px",
                  gap: "8px",
                }}
              >
                <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: pill.color }} />
                <span style={{ color: pill.color, fontSize: "14px" }}>{pill.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* URL bottom right */}
        <div
          style={{
            position: "absolute",
            bottom: "40px",
            right: "80px",
            color: "#4B5563",
            fontSize: "16px",
          }}
        >
          anant.dev
        </div>
      </div>
    ),
    { ...size }
  );
}
