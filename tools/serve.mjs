import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const port = Number(process.env.PORT || 4173);
const mime = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".json": "application/json; charset=utf-8", ".md": "text/markdown; charset=utf-8", ".css": "text/css; charset=utf-8" };

createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, `http://127.0.0.1:${port}`).pathname);
    const relative = normalize(pathname === "/" ? "/index.html" : pathname).replace(/^[/\\]+/, "");
    const target = resolve(join(root, relative));
    if (target !== root && !target.startsWith(root + sep)) throw new Error("outside root");
    const info = await stat(target);
    if (!info.isFile()) throw new Error("not a file");
    res.writeHead(200, { "content-type": mime[extname(target).toLowerCase()] || "application/octet-stream", "cache-control": "no-store" });
    res.end(await readFile(target));
  } catch {
    res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    res.end("Not found");
  }
}).listen(port, "127.0.0.1", () => console.log(`SCE conveying public reference: http://127.0.0.1:${port}/`));
