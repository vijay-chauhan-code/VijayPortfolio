import { ImageResponse } from "next/og";
import { person } from "@/data/profile";
export const dynamic = "force-static";
export function GET() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        padding: 86,
        background: "linear-gradient(125deg,#070911 35%,#2a205c)",
        color: "#fafaff",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 28, letterSpacing: 6, color: "#b4a5ff" }}>
          PORTFOLIO
        </div>
        <div style={{ fontSize: 92, letterSpacing: -5, marginTop: 36 }}>
          {person.name}
        </div>
        <div style={{ fontSize: 48, color: "#b4a5ff" }}>{person.role}</div>
        <div style={{ fontSize: 28, marginTop: 68 }}>
          React.js · Next.js · JavaScript
        </div>
      </div>
      <div
        style={{
          display: "flex",
          width: 300,
          height: 300,
          borderRadius: 150,
          border: "4px solid #a894ff",
          fontSize: 126,
          letterSpacing: -10,
          alignItems: "center",
          justifyContent: "center",
          background: "#181534",
        }}
      >
        VC
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
