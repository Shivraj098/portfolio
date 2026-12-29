import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${site.name}, ${site.role}`;

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 80,
        background: "#121317",
        color: "#ecedf0",
      }}
    >
      <div style={{ fontSize: 72 }}>{site.name}</div>
      <div style={{ fontSize: 36, color: "#6ea8ff", marginTop: 16 }}>{site.role}</div>
    </div>,
    size,
  );
}
