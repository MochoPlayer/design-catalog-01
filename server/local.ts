import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { createServer as createViteServer } from "vite";
import { handleNames, handleOwner } from "./catalog.ts";

const root = fileURLToPath(new URL("..", import.meta.url));
const dist = join(root, "dist");
const preview = process.argv.includes("--preview");
const port = preview ? 4173 : 5173;

const types: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".woff2": "font/woff2",
  ".json": "application/json",
};

async function readBody(req: IncomingMessage): Promise<Buffer> {
  const chunks: Buffer[] = [];
  for await (const chunk of req) chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  return Buffer.concat(chunks);
}

async function toRequest(req: IncomingMessage): Promise<Request> {
  const host = req.headers.host ?? "127.0.0.1";
  const url = new URL(req.url ?? "/", "http://" + host);
  const headers = new Headers();
  for (const [key, value] of Object.entries(req.headers)) {
    if (typeof value === "string") headers.set(key, value);
    else if (Array.isArray(value)) headers.set(key, value.join(", "));
  }
  const method = req.method ?? "GET";
  const body = method === "GET" || method === "HEAD" ? undefined : await readBody(req);
  return new Request(url, { method, headers, body });
}

async function send(res: ServerResponse, response: Response) {
  res.statusCode = response.status;
  response.headers.forEach((value, key) => {
    if (key === "set-cookie") res.setHeader("set-cookie", value);
    else res.setHeader(key, value);
  });
  res.end(Buffer.from(await response.arrayBuffer()));
}

async function handleApi(req: IncomingMessage, res: ServerResponse): Promise<boolean> {
  const path = (req.url ?? "").split("?")[0];
  if (path !== "/api/names" && path !== "/api/owner") return false;
  const request = await toRequest(req);
  const response = path === "/api/names" ? await handleNames(request) : await handleOwner(request);
  await send(res, response);
  return true;
}

function serveFile(res: ServerResponse, file: string) {
  const type = types[extname(file)] ?? "application/octet-stream";
  res.statusCode = 200;
  res.setHeader("content-type", type);
  createReadStream(file).pipe(res);
}

if (preview) {
  createServer(async (req, res) => {
    try {
      if (await handleApi(req, res)) return;
      const urlPath = decodeURIComponent((req.url ?? "/").split("?")[0] || "/");
      const safe = normalize(urlPath).replace(/^(\.\.[/\\])+/, "");
      let file = join(dist, safe === "/" ? "index.html" : safe);
      if (!file.startsWith(dist)) {
        res.statusCode = 403;
        res.end("Forbidden");
        return;
      }
      if (!existsSync(file) || statSync(file).isDirectory()) file = join(dist, "index.html");
      serveFile(res, file);
    } catch (error) {
      res.statusCode = 500;
      res.end("Server error");
      console.error(error);
    }
  }).listen(port, "127.0.0.1", () => {
    console.log("preview http://127.0.0.1:" + port);
  });
} else {
  const vite = await createViteServer({
    root,
    server: { middlewareMode: true, host: "127.0.0.1", port },
    appType: "spa",
  });
  createServer(async (req, res) => {
    try {
      if (await handleApi(req, res)) return;
      vite.middlewares(req, res);
    } catch (error) {
      res.statusCode = 500;
      res.end("Server error");
      console.error(error);
    }
  }).listen(port, "127.0.0.1", () => {
    console.log("dev http://127.0.0.1:" + port);
  });
}
