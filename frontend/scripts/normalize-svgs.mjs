/**
 * Normalize SVG viewBoxes in public/elements/
 * Trims empty space by recomputing the actual content bounding box
 * from all path coordinates + the group transform.
 *
 * Usage: node scripts/normalize-svgs.mjs
 */

import fs from "fs";
import path from "path";

const DIR = new URL("../public/elements/", import.meta.url).pathname;

const files = fs.readdirSync(DIR).filter((f) => f.endsWith(".svg"));

for (const file of files) {
  const full = path.join(DIR, file);
  let svg = fs.readFileSync(full, "utf-8");

  // ── Find translate transform ─────────────────────────────────────────────
  const txMatch = svg.match(/transform="translate\(\s*([0-9.-]+)[,\s]+([0-9.-]+)\s*\)"/);
  const tx = txMatch ? parseFloat(txMatch[1]) : 0;
  const ty = txMatch ? parseFloat(txMatch[2]) : 0;

  // ── Find current viewBox ─────────────────────────────────────────────────
  const vbMatch = svg.match(/viewBox="([0-9.-]+)\s+([0-9.-]+)\s+([0-9.-]+)\s+([0-9.-]+)"/);
  if (!vbMatch) { console.log(`⏭  ${file}: no viewBox`); continue; }

  const vW = parseFloat(vbMatch[3]);
  const vH = parseFloat(vbMatch[4]);

  // ── Extract ALL coordinate pairs from path data ──────────────────────────
  // Match numbers after M/L/C/Q/S/T/Z commands (absolute)
  const coords = [...svg.matchAll(/[0-9.-]+,[0-9.-]+/g)].map((m) => {
    const [x, y] = m[0].split(",").map(Number);
    return { x: x + tx, y: y + ty };
  });

  if (coords.length === 0) { console.log(`⏭  ${file}: no coords`); continue; }

  const xs = coords.map((c) => c.x);
  const ys = coords.map((c) => c.y);

  const minX = Math.max(0, Math.min(...xs) - 2);
  const minY = Math.max(0, Math.min(...ys) - 2);
  const maxX = Math.min(vW, Math.max(...xs) + 2);
  const maxY = Math.min(vH, Math.max(...ys) + 2);

  const newW = maxX - minX;
  const newH = maxY - minY;

  if (newH < 5 || newW < 5) { console.log(`⏭  ${file}: bounds too small, skipped`); continue; }

  const newVB = `${minX.toFixed(2)} ${minY.toFixed(2)} ${newW.toFixed(2)} ${newH.toFixed(2)}`;
  const oldVB = `${vbMatch[1]} ${vbMatch[2]} ${vbMatch[3]} ${vbMatch[4]}`;

  svg = svg.replace(/viewBox="[^"]*"/, `viewBox="${newVB}"`);
  fs.writeFileSync(full, svg);

  console.log(`✅ ${file}`);
  console.log(`   old: ${oldVB}`);
  console.log(`   new: ${newVB}`);
}

console.log("\nDone. Restart next dev to see changes.");
