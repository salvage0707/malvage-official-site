import { ImageResponse } from "next/og";
import { profileName, siteName, siteUrl } from "./_data/site";

export const alt = `${profileName}のWebエンジニアポートフォリオ`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        padding: 88,
        background: "#0f172a",
        color: "#f8fafc",
      }}
    >
      <div style={{ color: "#7dd3fc", fontSize: 32 }}>WEB ENGINEER</div>
      <div style={{ fontSize: 112, fontWeight: 700 }}>{siteName}</div>
      <div style={{ color: "#cbd5e1", fontSize: 38 }}>
        {new URL(siteUrl).hostname}
      </div>
    </div>,
    size,
  );
}
