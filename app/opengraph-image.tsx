import { ImageResponse } from "next/og";

export const alt = "Pulkit Sujaan — Full-Stack Developer Portfolio";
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
          background: "#171717",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 22,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            opacity: 0.85,
          }}
        >
          <span>PULKIT SUJAAN</span>
          <span style={{ color: "#e82f30" }}>PORTFOLIO</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div
            style={{
              fontSize: 132,
              fontWeight: 900,
              lineHeight: 0.9,
              letterSpacing: "-0.04em",
              color: "#e82f30",
              textTransform: "uppercase",
            }}
          >
            PORTFOLIO
          </div>
          <div
            style={{
              fontSize: 32,
              color: "rgba(255,255,255,0.8)",
              maxWidth: 820,
            }}
          >
            Full-Stack Developer &amp; CSE Student @ IIIT Una
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 20,
            color: "rgba(255,255,255,0.55)",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          <span>pulkitsujaan.dev</span>
          <span>IIIT Una, India</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
