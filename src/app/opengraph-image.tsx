import { ImageResponse } from "next/og";
import { join } from "node:path";
import { readFile } from "node:fs/promises";
import { SITE } from "@/lib/constants";

export const alt = `${SITE.name} — ${SITE.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

const wordmarkData = await readFile(
  join(process.cwd(), "public/brand/mfp-wordmark-light.png"),
  "base64"
);
const wordmarkSrc = `data:image/png;base64,${wordmarkData}`;

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#121212",
          backgroundImage:
            "radial-gradient(circle at 82% 18%, rgba(255,122,51,0.35), rgba(255,122,51,0) 55%)",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={wordmarkSrc} height={110} alt="" />
        <div
          style={{
            marginTop: 28,
            fontSize: 34,
            fontWeight: 700,
            color: "#f9fafb",
            textTransform: "uppercase",
            letterSpacing: 1,
          }}
        >
          Утеплення будинків та квартир у Житомирі
        </div>
        <div style={{ marginTop: 16, fontSize: 26, color: "#ff7a33", fontWeight: 700 }}>
          Гарантія 3 роки · Фіксована ціна
        </div>
      </div>
    ),
    { ...size }
  );
}
