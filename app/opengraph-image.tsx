/* eslint-disable @next/next/no-img-element */
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

/** The picture people see when a page is shared on WhatsApp, Facebook, LinkedIn or X. Blog posts show their own. */
export const alt = "AllChat: get found on Google, keep talking on WhatsApp";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const logo = `data:image/svg+xml;base64,${(await readFile(join(process.cwd(), "public/logo_black.svg"))).toString("base64")}`;
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#031510", color: "#fff" }}>
      <img src={logo} alt="" width={294} height={112} />
      <div style={{ display: "flex", flexDirection: "column", fontSize: 76, lineHeight: 1.15, letterSpacing: -2 }}>
        <span>Get found on Google.</span>
        <span style={{ color: "#25d366" }}>Keep talking on WhatsApp.</span>
      </div>
      <span style={{ fontSize: 30, color: "#a9bdb5" }}>www.allchat.in</span>
    </div>, size);
}
