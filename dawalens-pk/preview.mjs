// Local preview of site/ at http://localhost:3002
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

const site = path.join(path.dirname(fileURLToPath(import.meta.url)), "site");
const port = Number(process.env.PORT) || 3002;
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript" };

// The same extra addresses Netlify serves from site/_redirects.
const aliases = new Map(
  fs.readFileSync(path.join(site, "_redirects"), "utf8").trim().split("\n").map((line) => line.split(/\s+/)),
);

http.createServer((req, res) => {
  let url = decodeURIComponent(req.url.split("?")[0]);
  url = aliases.get(url.replace(/\/$/, "")) || url;
  let file = path.join(site, path.normalize(url));
  if (!file.startsWith(site)) return res.writeHead(403).end();
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) {
    if (!url.endsWith("/")) return res.writeHead(301, { Location: url + "/" }).end();
    file = path.join(file, "index.html");
  }
  if (!fs.existsSync(file)) return res.writeHead(404).end("Not found");
  res.writeHead(200, { "Content-Type": types[path.extname(file)] || "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
}).listen(port, "127.0.0.1", () => console.log(`http://localhost:${port}`));
