import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const raiz = join(fileURLToPath(new URL(".", import.meta.url)), "..");
const PORT = 3849;

const TIPOS = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".json": "application/json; charset=utf-8",
  ".csv": "text/csv; charset=utf-8",
  ".webmanifest": "application/manifest+json",
};

const servidor = createServer((req, res) => {
  let ruta = decodeURIComponent(new URL(req.url || "/", "http://x").pathname);
  if (ruta === "/") ruta = "/index.html";
  const archivo = normalize(join(raiz, ruta.replace(/^\//, "").replace(/\//g, "\\")));
  if (!archivo.startsWith(raiz) || !existsSync(archivo) || !statSync(archivo).isFile()) {
    res.writeHead(404);
    res.end();
    return;
  }
  const ext = archivo.slice(archivo.lastIndexOf(".")).toLowerCase();
  const tipo = TIPOS[ext] || "application/octet-stream";
  res.writeHead(200, { "Content-Type": tipo, "Content-Length": statSync(archivo).size });
  if (req.method !== "HEAD") createReadStream(archivo).pipe(res);
  else res.end();
});

servidor.listen(PORT, "127.0.0.1", () => {
  console.log("");
  console.log("DSP y acondicionamiento — servidor Node activo");
  console.log(`  http://127.0.0.1:${PORT}/`);
  console.log("");
  console.log("No cierres esta ventana mientras estudias.");
  console.log("");
});
