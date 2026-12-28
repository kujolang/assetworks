import { createCanvas, loadImage } from "@napi-rs/canvas";
import { readFileSync, writeFileSync } from "node:fs";
import { once } from "node:events";
import { logo } from "./brand.mjs";

const W = 1920,
  H = 1080,
  canvas = createCanvas(W, H),
  c = canvas.getContext("2d");
const hero = await loadImage("hero.webp");
const proof = JSON.parse(readFileSync("proof.json", "utf8"));
const ink = "#090909",
  white = "#fff",
  gray = "#dedede";
const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => 1 - (1 - clamp(x)) ** 4;
function box(x, y, w, h, col = ink) {
  c.fillStyle = col;
  c.fillRect(x, y, w, h);
}
function text(str, x, y, size, col = ink, align = "left") {
  c.font = size + 'px "Departure Mono"';
  c.fillStyle = col;
  c.textAlign = align;
  c.fillText(String(str), x, y);
}
const art = await Promise.all(
  ["square", "circle"].map((s) => loadImage(s + ".svg")),
);
const center = (s, x, y, z, color) => text(s, x, y, z, color, "center");
function plate(i, x, y, w) {
  c.drawImage(art[i], x - w / 2, y - w / 2, w, w);
  c.strokeStyle = ink;
  c.lineWidth = 3;
  c.strokeRect(x - w / 2, y - w / 2, w, w);
  for (const a of [-1, 1])
    for (const b of [-1, 1]) {
      const X = x + a * (w / 2 + 20),
        Y = y + b * (w / 2 + 20);
      box(X - 11, Y, 24, 2);
      box(X, Y - 11, 2, 24);
    }
}
function tape(t, i) {
  for (let j = -3; j <= 3; j++) {
    const x = 960 + 582 * (j + 1 - ease(t / 0.85) + 0.045 * Math.sin(t * 1.6));
    plate(j === 0 ? i : 0, x, 537, 466);
    center("cover.svg   256 B", x, 861, 39, white);
  }
}
async function draw(t) {
  const k = Math.floor(t / 4),
    u = t % 4,
    q = ease(u / 0.55),
    r = proof.runs;
  box(0, 0, W, H, white);
  if (k === 8) {
    const a = ease(u / 0.6);
    c.globalAlpha = a;
    logo(c, 580, 335, 248);
    text("Kujo", 890, 540, 167);
    center("AssetWorks", 960, 733, 78);
    center("github.com/kujolang/assetworks", 960, 833, 40);
    c.globalAlpha = 1;
    return;
  }
  if (k === 0 || k === 4) {
    box(0, 0, W, H);
    center(
      k ? "One file gets replaced." : "Catch the wrong image.",
      960,
      182,
      94,
      white,
    );
    tape(u, k === 0 || u > 1.25 ? 1 : 0);
    box(696, 277, 528, 6, white);
    box(696, 794, 528, 6, white);
    center("KUJO   /   ASSETWORKS", 960, 1004, 30, white);
    return;
  }
  text("KUJO   /   AssetWorks", 86, 87, 38);
  text(
    ["", "FILES", "AGENT", "MANIFEST", "", "VALIDATE", "AGENT", "RECHECK"][k] +
      "   0" +
      k,
    1830,
    87,
    36,
    ink,
    "right",
  );
  box(86, 126, 1744, 3);
  if (k === 1) {
    center("Same name. Same size.", 960, 280, 94);
    for (let i = 0; i < 2; i++) {
      let x = 960 + (i ? 1 : -1) * (370 + 480 * (1 - q));
      plate(i, x, 598, 430);
      center("cover.svg", x, 910, 55);
      center(r[i].bytes + " bytes", x, 984, 40);
    }
    center("≠", 960, 635, 80);
  } else if (k === 2 || k === 3) {
    if (k === 2) {
      c.drawImage(hero, 0, 150, W, 920);
      box(0, 156, 910, 904, white);
    } else plate(0, 1470, 552, 552);
    text(k === 2 ? "Record the original." : "The file record", 90, 320, 80);
    const rows =
      k === 2
        ? [
            "$ assetworks manifest",
            "  --id manifest-cover",
            "  --actor agent",
            "  --input manifest.json",
            '  --path "$PWD/cover.svg" --json',
          ]
        : [
            "id       " + proof.id,
            "actor    " + proof.actor,
            "bytes    " + r[0].bytes,
            "sha256   " + proof.sha256.slice(0, 16) + "...",
          ];
    rows.forEach((s, j) => {
      let a = ease((u - j * 0.32) / 0.35);
      c.globalAlpha = a;
      text(s, 98 + 50 * (1 - a), 470 + 100 * j, k === 2 ? 44 : 51);
    });
    c.globalAlpha = 1;
    if (k === 3) text("cover.svg", 1470, 956, 45, ink, "center");
  } else if (k === 5) {
    center("$ assetworks validate --json", 960, 280, 74);
    const frame = await loadImage("frames/" + Math.floor(u * 24) + ".png");
    c.drawImage(frame, 204, 321, 1512, 850);
    const hashes = [proof.sha256, r[1].sha256];
    hashes.forEach((s, i) => {
      box(286, 439 + i * 263, 986, 95, white);
      text(
        (i ? "CURRENT    " : "RECORDED   ") + s.slice(0, 16) + "...",
        316,
        501 + i * 263,
        48,
      );
    });
  } else {
    const run = r[k === 6 ? 1 : 2];
    center(
      k === 6 ? "The checksum changed." : "Restore the original.",
      960,
      282,
      85,
    );
    plate(k === 6 || u < 0.48 ? 1 : 0, 445, 620, 490);
    center("cover.svg", 445, 959, 47);
    const rows =
      k === 6
        ? [
            '"ok": false',
            '"code": "' + run.response.data.invalid[0].code + '"',
            "exit 1",
          ]
        : ["$ assetworks validate --json", '"valid": true', "exit 0"];
    rows.forEach((s, i) => {
      c.globalAlpha = ease((u - i * 0.38 - 0.1) / 0.35);
      text(s, 836, 490 + 105 * i, 53);
    });
    c.globalAlpha = 1;
    const a = ease((u - 1.42) / 0.44);
    box(831, 784, 928 * a, 139);
    if (a > 0.96) text("AGENT  /  " + run.decision, 875, 880, 70, white);
  }
}
if (process.argv.includes("preview")) {
  for (let k = 0; k < 9; k++) {
    await draw(4 * k + 2.8);
    writeFileSync("shot" + k + ".png", canvas.toBuffer("image/png"));
  }
} else
  for (let frame = 0; frame < 864; frame++) {
    await draw(frame / 24);
    if (!process.stdout.write(canvas.data()))
      await once(process.stdout, "drain");
  }
