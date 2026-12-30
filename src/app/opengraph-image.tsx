import { ImageResponse } from "next/og";

export const alt = "Rishi Kapadia, Full-Stack Developer";
export const size = { width: 1200, height: 630 };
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
          justifyContent: "center",
          padding: 96,
          background: "#0a0a0a",
          color: "#ffffff",
        }}
      >
        <div style={{ fontSize: 112 }}>Rishi Kapadia</div>
        <div style={{ fontSize: 56, color: "#3b82f6", marginTop: 8 }}>
          Full-Stack Developer
        </div>
        <div style={{ fontSize: 34, color: "#a3a3a3", marginTop: 40 }}>
          React, Next.js, Node.js, Python, PostgreSQL
        </div>
      </div>
    ),
    size,
  );
}
