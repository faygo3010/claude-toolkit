// Headless Edge screenshots via the DevTools protocol (Node 24 has a global
// WebSocket). Usage: node shoot.mjs <outDir> <width> <height> <mobile 0|1> <url> <scrollY,...>
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const [outDir, W, H, mobile, url, scrolls = "0"] = process.argv.slice(2);
const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const port = 9300 + Math.floor(Math.random() * 500);
const profile = path.join(outDir, `.edge-${port}`);
fs.mkdirSync(outDir, { recursive: true });

const edge = spawn(EDGE, [
  "--headless=new", `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`,
  "--no-first-run", "--hide-scrollbars", `--window-size=${W},${H}`, "about:blank",
]);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let target;
for (let i = 0; i < 50 && !target; i++) {
  await sleep(200);
  try {
    const list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
    target = list.find((t) => t.type === "page");
  } catch {}
}
if (!target) throw new Error("Edge did not start");

const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener("open", r, { once: true }));
let id = 0;
const pending = new Map();
ws.addEventListener("message", (e) => {
  const msg = JSON.parse(e.data);
  if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); }
});
const send = (method, params = {}) =>
  new Promise((r) => { const n = ++id; pending.set(n, r); ws.send(JSON.stringify({ id: n, method, params })); });

await send("Page.enable");
await send("Runtime.enable");
await send("Emulation.setDeviceMetricsOverride", {
  width: +W, height: +H, deviceScaleFactor: 1, mobile: mobile === "1",
});
if (mobile === "1") await send("Emulation.setTouchEmulationEnabled", { enabled: true });
await send("Page.navigate", { url });
await sleep(5000);

const errors = await send("Runtime.evaluate", {
  expression: "JSON.stringify({w: document.documentElement.scrollWidth, iw: innerWidth, h: document.documentElement.scrollHeight})",
  returnByValue: true,
});
console.log("page", errors.result?.result?.value);

const slug = new URL(url).pathname.replace(/\W+/g, "-").replace(/^-|-$/g, "") || "home";
for (const y of scrolls.split(",")) {
  // Scroll in small steps so scroll-triggered reveals fire on the way down.
  await send("Runtime.evaluate", {
    expression: `(async () => { const t = ${y}; let c = scrollY; while (Math.abs(c - t) > 1) { c += Math.sign(t - c) * Math.min(400, Math.abs(t - c)); scrollTo(0, c); await new Promise(r => setTimeout(r, 60)); } })()`,
    awaitPromise: true,
  });
  await sleep(2500);
  const shot = await send("Page.captureScreenshot", { format: "jpeg", quality: 70 });
  const file = path.join(outDir, `${slug}-${W}-${y}.jpg`);
  fs.writeFileSync(file, Buffer.from(shot.result.data, "base64"));
  console.log("saved", file);
}
ws.close();
// Edge spawns child processes; kill the whole tree or they keep running
// and hold the temp profile open.
if (process.platform === "win32") spawn("taskkill", ["/PID", String(edge.pid), "/T", "/F"]);
else edge.kill();
await sleep(500);
try { fs.rmSync(profile, { recursive: true, force: true }); } catch {}
