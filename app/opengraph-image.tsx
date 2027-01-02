import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Susmito Datta — Software & AI";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Static .woff builds of the site's two typefaces (the image renderer cannot read .woff2)
const font = (family: string, weight: number) =>
  readFile(join(process.cwd(), `node_modules/@fontsource/${family}/files/${family}-latin-${weight}-normal.woff`));

export default async function OpengraphImage() {
  const [newsreader, geist, logo] = await Promise.all([
    font("newsreader", 400),
    font("geist", 400),
    readFile(join(process.cwd(), "public/logo/logo-black.png"), "base64"),
  ]);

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
          fontFamily: "Geist",
          padding: "64px 80px",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/png;base64,${logo}`} width={240} height={80} alt="" style={{ marginLeft: -8 }} />

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontFamily: "Newsreader", fontSize: 112, lineHeight: 1.05, letterSpacing: -2 }}>
            Susmito Datta
          </div>
          <div style={{ fontSize: 34, lineHeight: 1.45, color: "#434a5e", maxWidth: 1040 }}>
            Software builder from Bangladesh, studying AI engineering full time.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(27, 32, 48, 0.2)",
            paddingTop: 28,
            fontSize: 24,
            color: "#5c6478",
          }}
        >
          <div>Projects · Learning log · Writing</div>
          <div>susmito-portfolio.vercel.app</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Newsreader", data: newsreader, weight: 400, style: "normal" },
        { name: "Geist", data: geist, weight: 400, style: "normal" },
      ],
    }
  );
}
