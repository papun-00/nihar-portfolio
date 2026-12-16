import { ImageResponse } from "next/og";

export const alt = "Nihar Ranjan Mohapatra | Full Stack Developer — 3D Night Desk Portfolio";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px 72px",
        backgroundColor: "#05070f",
        backgroundImage:
          "radial-gradient(circle at 82% 24%, rgba(245, 165, 74, 0.28), transparent 46%), radial-gradient(circle at 22% 78%, rgba(76, 139, 245, 0.24), transparent 50%)",
        color: "#eef0f5",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "10px 20px",
            borderRadius: 999,
            border: "1px solid rgba(245, 165, 74, 0.45)",
            background: "rgba(245, 165, 74, 0.1)",
            color: "#f5a54a",
            fontSize: 20,
            fontWeight: 600,
          }}
        >
          ● Open to work · Bhubaneswar, India
        </div>
        <div
          style={{
            fontSize: 20,
            color: "#9aa5ba",
            letterSpacing: "0.18em",
          }}
        >
          3D DESK PORTFOLIO
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div
          style={{
            fontSize: 72,
            fontWeight: 800,
            letterSpacing: "-0.04em",
            lineHeight: 1.04,
          }}
        >
          Nihar Ranjan Mohapatra
        </div>
        <div
          style={{
            fontSize: 32,
            color: "#9aa5ba",
            maxWidth: 900,
            lineHeight: 1.35,
          }}
        >
          Full Stack Developer building modern web apps and exploring AI, cybersecurity, cloud &amp;
          quantum computing.
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderTop: "1px solid rgba(238, 240, 245, 0.14)",
          paddingTop: 24,
          fontSize: 22,
          color: "#eef0f5",
        }}
      >
        <div style={{ color: "#f5a54a" }}>Code. Secure. Build. Repeat.</div>
        <div style={{ color: "#9aa5ba" }}>React · Next.js · Node · Docker · AWS</div>
      </div>
    </div>,
    {
      ...size,
    }
  );
}
