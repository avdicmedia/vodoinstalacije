// Statički server za vodoinstalacije.ba + brojčanik posjeta (zamjena za counter.php)
const http = require("http"), fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "public");
const DATA = path.join(process.env.DATA_DIR || __dirname, "counter.txt");
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml", ".jpg": "image/jpeg", ".webp": "image/webp", ".png": "image/png", ".ico": "image/x-icon" };
let count = 0;
try { count = parseInt(fs.readFileSync(DATA, "utf8"), 10) || 0; } catch {}

http.createServer((req, res) => {
  let p;
  try { p = decodeURIComponent(new URL(req.url, "http://x").pathname); } catch { res.writeHead(400); return res.end(); }
  if (p === "/counter.php") {
    const h = { "content-type": "application/json", "cache-control": "no-store" };
    if (!/(^|;\s*)husara_v=/.test(req.headers.cookie || "")) {
      count++;
      fs.writeFile(DATA, String(count), () => {});
      h["set-cookie"] = "husara_v=1; Max-Age=86400; Path=/; SameSite=Lax";
    }
    res.writeHead(200, h);
    return res.end(JSON.stringify({ n: count }));
  }
  if (p.endsWith("/")) p += "index.html";
  let file = path.join(ROOT, p);
  if (file !== ROOT && !file.startsWith(ROOT + path.sep)) { res.writeHead(403); return res.end(); }
  if (!path.extname(file)) file += ".html";
  fs.readFile(file, (err, buf) => {
    if (err) { res.writeHead(404, { "content-type": "text/html; charset=utf-8" }); return res.end('<h1>Stranica nije pronađena</h1><p><a href="/">Početna</a></p>'); }
    const ext = path.extname(file);
    res.writeHead(200, { "content-type": TYPES[ext] || "application/octet-stream", "x-content-type-options": "nosniff",
      "cache-control": /\.(jpg|webp|png|svg)$/.test(ext) ? "public, max-age=604800" : "no-cache" });
    res.end(req.method === "HEAD" ? undefined : buf);
  });
}).listen(process.env.PORT || 3000, "0.0.0.0", () => console.log("Radi na portu " + (process.env.PORT || 3000)));
