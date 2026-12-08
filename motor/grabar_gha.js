// Driver CDP (GitHub Actions): render determinista fotograma a fotograma.
// Adaptado de grabar_prod.js: ROOT = esta carpeta, Chrome desde CHROME_PATH,
// ws desde node_modules local (npm install).
// Uso:
//   node grabar_gha.js stills <htmlRel> <dirSalida> "2,10,18" [ancho]
//   node grabar_gha.js frames <htmlRel> <dirSalida> <durSeg> [ancho] [inicio]
// htmlRel y dirSalida son relativos a la carpeta motor/.
const { spawn } = require("child_process");
const fs = require("fs");
const http = require("http");
const path = require("path");
const WebSocket = require("ws");

const ROOT = __dirname;
const PORT = parseInt(process.env.PORT_HTTP || "8941", 10);
const CDP = parseInt(process.env.PORT_CDP || "9351", 10);
const os = require("os");
const CHROME = process.env.CHROME_PATH;
if (!CHROME) { console.error("ERROR: define CHROME_PATH con la ruta de Chrome"); process.exit(2); }
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const MIME = { ".html": "text/html", ".js": "text/javascript", ".wav": "audio/wav", ".mp3": "audio/mpeg", ".ass": "text/plain" };

const server = http.createServer((req, res) => {
  const p = path.join(ROOT, decodeURIComponent(req.url.split("?")[0]));
  fs.readFile(p, (err, data) => {
    if (err) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { "Content-Type": MIME[path.extname(p)] || "application/octet-stream" });
    res.end(data);
  });
});

async function main() {
  const modo = process.argv[2];
  const htmlRel = process.argv[3];
  const dirRel = process.argv[4];
  const ancho = parseInt(modo === "stills" ? (process.argv[6] || "1080") : (process.argv[6] || "1080"), 10);
  const alto = Math.round(ancho * 1920 / 1080);
  await new Promise((r) => server.listen(PORT, "127.0.0.1", r));
  const chrome = spawn(CHROME, [
    "--headless=new", "--no-sandbox", "--enable-unsafe-swiftshader", "--use-angle=swiftshader",
    "--autoplay-policy=no-user-gesture-required",
    "--disable-background-timer-throttling", "--disable-backgrounding-occluded-windows",
    "--disable-renderer-backgrounding", "--disable-frame-rate-limit",
    "--remote-debugging-port=" + CDP,
    "--user-data-dir=" + (process.env.CHROME_PROFILE || path.join(os.tmpdir(), "cartoon-profile-gha")),
    "--window-size=" + ancho + "," + alto,
    "about:blank",
  ], { stdio: "ignore" });
  let ws;
  try {
    let version = null;
    for (let i = 0; i < 40 && !version; i++) {
      try { version = await (await fetch("http://127.0.0.1:" + CDP + "/json/version")).json(); }
      catch (e) { await sleep(500); }
    }
    if (!version) throw new Error("CDP no respondió");
    ws = new WebSocket(version.webSocketDebuggerUrl);
    await new Promise((res, rej) => { ws.on("open", res); ws.on("error", rej); });
    let id = 0; const pending = new Map();
    ws.on("message", (data) => {
      const msg = JSON.parse(data);
      if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); }
    });
    const send = (method, params = {}, sessionId) => new Promise((resolve) => {
      const mid = ++id; pending.set(mid, resolve);
      ws.send(JSON.stringify({ id: mid, method, params, ...(sessionId ? { sessionId } : {}) }));
    });
    const { result: { targetId } } = await send("Target.createTarget", { url: "about:blank" });
    const { result: { sessionId } } = await send("Target.attachToTarget", { targetId, flatten: true });
    await send("Page.enable", {}, sessionId);
    await send("Runtime.enable", {}, sessionId);
    await send("Emulation.setDeviceMetricsOverride",
      { width: ancho, height: alto, deviceScaleFactor: 1, mobile: false }, sessionId);

    if (modo === "frames") {
      const dir = path.join(ROOT, dirRel);
      fs.mkdirSync(dir, { recursive: true });
      const fps = 30;
      const dur = parseFloat(process.argv[5]);
      const total = Math.round(dur * fps);
      const inicio = parseInt(process.argv[7] || "0", 10);
      await send("Page.navigate", { url: "http://127.0.0.1:" + PORT + "/" + htmlRel + "?w=" + ancho }, sessionId);
      await sleep(6000);
      const tIni = Date.now();
      for (let i = inicio; i < total; i++) {
        const t = i / fps;
        await send("Runtime.evaluate", { expression: "window.__setT(" + t.toFixed(3) + "); 'ok'", returnByValue: true }, sessionId);
        const shot = await send("Page.captureScreenshot", { format: "jpeg", quality: 86 }, sessionId);
        fs.writeFileSync(path.join(dir, "f_" + String(i).padStart(4, "0") + ".jpg"), Buffer.from(shot.result.data, "base64"));
        if (i % 120 === 0) console.log("frame", i, "/", total, ((Date.now() - tIni) / 1000).toFixed(0), "s");
      }
      console.log("FRAMES OK", total, "en", ((Date.now() - tIni) / 1000).toFixed(0), "s");
    } else {
      const dir = path.join(ROOT, dirRel);
      fs.mkdirSync(dir, { recursive: true });
      const tiempos = (process.argv[5] || "2").split(",").map(Number);
      for (const t of tiempos) {
        await send("Page.navigate", { url: "http://127.0.0.1:" + PORT + "/" + htmlRel + "?w=" + ancho + "&t=" + t }, sessionId);
        await sleep(3500);
        await send("Runtime.evaluate", { expression: "window.__setT(" + t + "); 'ok'", returnByValue: true }, sessionId);
        await sleep(400);
        const shot = await send("Page.captureScreenshot", { format: "png" }, sessionId);
        const buf = Buffer.from(shot.result.data, "base64");
        const name = "f_" + String(t).replace(".", "_") + ".png";
        fs.writeFileSync(path.join(dir, name), buf);
        console.log("STILL", name, buf.length);
      }
    }
  } finally {
    try { if (ws) ws.close(); } catch (e) {}
    chrome.kill("SIGKILL");
    server.close();
  }
}
main().then(() => process.exit(0)).catch((e) => { console.error("ERROR:", e.message); process.exit(1); });
