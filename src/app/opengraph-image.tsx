/* eslint-disable @next/next/no-img-element */
import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";

export const alt = "XEOPS — Software Company Building Digital Products";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const logoBuffer = readFileSync(join(process.cwd(), "public/logo.png"));
const logoSrc = `data:image/png;base64,${logoBuffer.toString("base64")}`;

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0A0D0D",
          color: "#FFFFFF",
          padding: "64px 72px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <img
              src={logoSrc}
              alt="XEOPS Logo"
              height={46}
              style={{ objectFit: "contain" }}
            />
            <span
              style={{
                fontSize: "28px",
                fontWeight: 600,
                letterSpacing: "0.08em",
              }}
            >
              XEOPS
            </span>
          </div>

          <span
            style={{
              fontSize: "16px",
              color: "#A3AAAA",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
            }}
          >
            xeops.in
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <span
            style={{
              fontSize: "18px",
              color: "#9AA3A3",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
            }}
          >
            Software Company
          </span>
          <div
            style={{
              fontSize: "52px",
              fontWeight: 600,
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
              maxWidth: "920px",
            }}
          >
            Focused software products built for clarity and real-world scale.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.16)",
            paddingTop: "28px",
            fontSize: "20px",
            color: "#D0D6D6",
          }}
        >
          <div style={{ display: "flex", gap: "36px" }}>
            <span>ZEON — Warehouse Management</span>
            <span style={{ color: "#6E7779" }}>·</span>
            <span>SCOPUS — Student Document Platform</span>
          </div>
          <span style={{ fontSize: "16px", color: "#8B9494" }}>
            UDYAM-KL-03-0044323
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
