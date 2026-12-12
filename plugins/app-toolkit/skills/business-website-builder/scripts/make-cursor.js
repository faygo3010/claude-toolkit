// Draws a 16x16 pixel-art pencil (tip bottom-left, eraser top-right) and
// writes it as a 32x32 PNG (each art pixel = 2x2). No dependencies.
const fs = require("fs");
const zlib = require("zlib");
const path = require("path");

const outDir = process.argv[2];
const hex = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16), 255];

function draw(bodyHex) {
  const C = {
    outline: hex("#07080b"),
    graphite: hex("#2b2e3a"),
    wood: hex("#e9c99a"),
    body: hex(bodyHex),
    bodyShade: hex(bodyHex).map((v, i) => (i < 3 ? Math.round(v * 0.72) : v)),
    ferrule: hex("#b9bdc9"),
    eraser: hex("#f08ca0"),
  };
  const N = 16;
  const tip = [1.2, 14.8];
  const end = [14.6, 1.4];
  const L = Math.hypot(end[0] - tip[0], end[1] - tip[1]);
  const u = [(end[0] - tip[0]) / L, (end[1] - tip[1]) / L];
  const n = [-u[1], u[0]];
  const W = 1.75; // body half-width
  const CONE = 4.2; // length of the sharpened cone

  const px = [];
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      const v = [x + 0.5 - tip[0], y + 0.5 - tip[1]];
      const t = v[0] * u[0] + v[1] * u[1];
      const d = v[0] * n[0] + v[1] * n[1];
      const half = t < CONE ? Math.max(0, (t / CONE) * W) : W;
      let c = null;
      if (t >= -0.6 && t <= L + 0.6) {
        if (Math.abs(d) <= half + 0.05 && t >= 0 && t <= L) {
          if (t < 1.8) c = C.graphite;
          else if (t < CONE) c = C.wood;
          else if (t < L - 4.2) c = d > 0.35 ? C.bodyShade : C.body;
          else if (t < L - 2.6) c = C.ferrule;
          else c = C.eraser;
        } else if (Math.abs(d) <= half + 1.05) {
          c = C.outline;
        }
      }
      px.push(c);
    }
  }
  return px;
}

function png(px, scale) {
  const N = 16, S = N * scale;
  const raw = Buffer.alloc(S * (S * 4 + 1));
  for (let y = 0; y < S; y++) {
    raw[y * (S * 4 + 1)] = 0;
    for (let x = 0; x < S; x++) {
      const c = px[Math.floor(y / scale) * N + Math.floor(x / scale)] || [0, 0, 0, 0];
      raw.set(c, y * (S * 4 + 1) + 1 + x * 4);
    }
  }
  const chunk = (type, data) => {
    const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
    const td = Buffer.concat([Buffer.from(type), data]);
    const crc = Buffer.alloc(4); crc.writeUInt32BE(zlib.crc32(td) >>> 0);
    return Buffer.concat([len, td, crc]);
  };
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(S, 0); ihdr.writeUInt32BE(S, 4);
  ihdr[8] = 8; ihdr[9] = 6; ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk("IHDR", ihdr),
    chunk("IDAT", zlib.deflateSync(raw)),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "pencil.png"), png(draw("#f2c94c"), 2));
fs.writeFileSync(path.join(outDir, "pencil-active.png"), png(draw("#8d9cff"), 2));
// Large previews for checking the art, not shipped.
fs.writeFileSync(path.join(__dirname, "pencil-preview.png"), png(draw("#f2c94c"), 16));
console.log("ok");
