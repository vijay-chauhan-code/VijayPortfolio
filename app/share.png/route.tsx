import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { person } from "@/data/profile";

export const dynamic = "force-static";

export async function GET() {
  const photo = await readFile(join(process.cwd(), "public/images/profile.jpg"));
  const column = {
    display: "flex" as const,
    flexDirection: "column" as const,
    width: 250,
    fontSize: 36,
    letterSpacing: -1.5,
    lineHeight: 1.15,
  };

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        padding: "0 32px",
        background: "linear-gradient(90deg,#071324 25%,#102e58 75%)",
        color: "#fafaff",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      {/* Keep text outside the central 630px used by square thumbnails. */}
      <div style={column}>
        <div style={{ fontSize: 18, color: "#83b6ff", letterSpacing: 4, marginBottom: 12 }}>
          PORTFOLIO
        </div>
        <div style={{ whiteSpace: "nowrap", fontWeight: 700 }}>{person.name}</div>
      </div>
      <div style={{
        display: "flex", position: "relative", overflow: "hidden",
        width: 630, height: 630, flexShrink: 0,
      }}>
        {/* ImageResponse renders the embedded JPEG directly. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`data:image/jpeg;base64,${photo.toString("base64")}`}
          alt={person.name}
          width={1320}
          height={1320}
          style={{ position: "absolute", left: -345, top: -110 }}
        />
        <div style={{
          position: "absolute", width: "100%", height: "100%",
          background: "linear-gradient(90deg,#071324 0%,#07132400 20%,#102e5800 80%,#102e58 100%)",
        }} />
      </div>
      <div style={{ ...column, alignItems: "flex-end", textAlign: "right", fontSize: 39 }}>
        {person.role}
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
