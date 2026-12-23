import { ImageResponse } from "next/og";

export const alt = "Susmito Datta — Software builder learning AI engineering";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#eef1f6",
          color: "#1b2030",
          padding: 80,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28, color: "#434a5e" }}>
          <div style={{ width: 14, height: 14, borderRadius: 14, background: "#3a7bff" }} />
          Learning in public
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 112, lineHeight: 1.02, letterSpacing: -3 }}>Susmito Datta</div>
          <div style={{ fontSize: 40, color: "#434a5e", maxWidth: 900 }}>
            Software builder from Bangladesh, studying AI engineering full time.
          </div>
        </div>
      </div>
    ),
    size
  );
}
