/** Regenerates the PWA icons from the tiger emblem: `npx tsx scripts/make-icons.tsx` */
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import sharp from "sharp";
import TigerEmblem from "../components/TigerEmblem";

const vars: Record<string, string> = {
  "var(--ink)": "#14202b",
  "var(--gold)": "#e0a526",
  "var(--cream)": "#f7f0e1",
  "var(--red)": "#c2381f",
  "var(--teal)": "#2f6f73",
};

function svg(size: number, scale: number) {
  let tiger = renderToStaticMarkup(<TigerEmblem />);
  for (const [k, v] of Object.entries(vars)) tiger = tiger.split(k).join(v);
  const inner = tiger.replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, "");
  const s = 200 * scale;
  const off = (200 - s) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 200 200">
    <rect width="200" height="200" fill="#3d7c7d"/>
    <g transform="translate(${off} ${off + 4}) scale(${scale})">${inner}</g></svg>`;
}

const out = async (file: string, size: number, scale: number) =>
  sharp(Buffer.from(svg(size, scale))).resize(size, size).png().toFile(file);

(async () => {
await out("public/icons/icon-192.png", 192, 0.92);
await out("public/icons/icon-512.png", 512, 0.92);
await out("public/icons/icon-maskable-512.png", 512, 0.7);
await out("app/apple-icon.png", 180, 0.84);
await out("app/icon.png", 64, 1);
console.log("icons written");
})();
