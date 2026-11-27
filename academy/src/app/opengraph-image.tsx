import { ImageResponse } from "next/og";
export const alt = "SSBA - Your game. Next level. Badminton coaching in Pune.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        background: "#143f34",
        color: "#f6f4ea",
        padding: "64px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 24,
        }}
      >
        <b>SSBA / THE ACADEMY</b>
        <span>PUNE, MAHARASHTRA</span>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 100,
          lineHeight: 1,
          fontWeight: 800,
        }}
      >
        <span>YOUR GAME.</span>
        <span style={{ color: "#e3ed86" }}>NEXT LEVEL.</span>
      </div>
      <div style={{ display: "flex", fontSize: 25 }}>
        Six Pune centres. Badminton for every starting point.
      </div>
    </div>,
    size,
  );
}
