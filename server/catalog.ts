import { colorGuide } from "../src/colorGuide.ts";
import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { sql } from "./db.ts";

const COOKIE = "catalog_owner";
const SESSION_MS = 1000 * 60 * 60 * 24 * 30;
const NAME_IDS = new Set([
  "group:color",
  "group:type",
  "group:texture",
  "group:layout",
  ...colorGuide.flatMap(section => section.entries.map(entry => entry.id)),
  "color:triadic-split-complementary", // Preserve saved names from the former combined card.
  "type:humanist-renaissance-serif",
  "type:high-contrast-modern-serif",
  "type:neo-grotesque-swiss-sans",
  "type:broadsheet-condensed-display",
  "type:technical-monospace",
  "type:kinetic-expressive-display",
  "texture:flat-crisp-vector",
  "texture:tactile-paper-print-grain",
  "texture:sculptural-matte-clay-felt",
  "texture:translucent-glass-refraction",
  "texture:frosted-diffused-glass",
  "texture:brushed-metal-hardware",
  "texture:liquid-chrome",
  "texture:matte-polymer-molded-plastic",
  "texture:glossy-lacquer-ceramic-glaze",
  "texture:holographic-foil",
  "texture:cotton-rag-paper",
  "texture:woven-linen-fabric",
  "texture:raw-concrete-stone",
  "texture:raw-pixel-lo-fi-raster",
  "layout:modular-swiss-bento-grid",
  "layout:editorial-magazine-asymmetric",
  "layout:single-subject-hero-gallery",
  "layout:spatial-diagram-isometric",
  "layout:dense-technical-dashboard",
  "layout:narrative-scroll-storyboard",
]);

const attempts = new Map<string, { count: number; resetAt: number }>();

function published(): boolean {
  return (process.env.CURSOR_APP_ID?.trim() ?? "") !== "";
}

function json(data: unknown, status = 200, extra?: HeadersInit): Response {
  const headers = new Headers(extra);
  headers.set("content-type", "application/json; charset=utf-8");
  headers.set("cache-control", "private, no-store");
  return new Response(JSON.stringify(data), { status, headers });
}

function sameOriginWrite(request: Request): boolean {
  const site = request.headers.get("sec-fetch-site");
  if (site === "same-origin" || site === "none") return true;
  if (site) return false;
  const origin = request.headers.get("origin");
  return Boolean(origin) && origin !== "null";
}

function cookieValue(request: Request): string {
  const raw = request.headers.get("cookie") ?? "";
  for (const part of raw.split(";")) {
    const [name, ...rest] = part.trim().split("=");
    if (name === COOKIE) return rest.join("=");
  }
  return "";
}

function safeEqual(left: string, right: string): boolean {
  const a = Buffer.from(left);
  const b = Buffer.from(right);
  if (a.length !== b.length) {
    timingSafeEqual(a, a);
    return false;
  }
  return timingSafeEqual(a, b);
}

async function localOwnerKey(): Promise<string> {
  const path = ".pglite/local-owner-key";
  try {
    const existing = (await readFile(path, "utf8")).trim();
    if (existing) return existing;
  } catch {
    // Create a local-only key below.
  }
  const created = randomBytes(24).toString("hex");
  await mkdir(".pglite", { recursive: true });
  await writeFile(path, created, { mode: 0o600 });
  return created;
}

async function ownerKey(): Promise<string> {
  const fromEnv = process.env.CATALOG_OWNER_KEY?.trim() ?? "";
  if (fromEnv) return fromEnv;
  if (published()) return "";
  return localOwnerKey();
}

async function sessionSecret(): Promise<string> {
  const rows = await sql<{ value: string }>("select value from catalog_secrets where key = $1", ["session"]);
  if (rows[0]?.value) return rows[0].value;
  const created = randomBytes(32).toString("hex");
  await sql(
    "insert into catalog_secrets (key, value) values ($1, $2) on conflict (key) do nothing",
    ["session", created],
  );
  const again = await sql<{ value: string }>("select value from catalog_secrets where key = $1", ["session"]);
  return again[0]?.value ?? created;
}

function sign(secret: string, payload: string): string {
  return createHmac("sha256", secret).update(payload).digest("hex");
}

async function issueSession(): Promise<string> {
  const exp = String(Date.now() + SESSION_MS);
  const payload = "owner." + exp;
  return payload + "." + sign(await sessionSecret(), payload);
}

async function sessionValid(request: Request): Promise<boolean> {
  const token = cookieValue(request);
  const parts = token.split(".");
  if (parts.length !== 3 || parts[0] !== "owner") return false;
  const exp = Number(parts[1]);
  if (!Number.isFinite(exp) || exp < Date.now()) return false;
  const payload = parts[0] + "." + parts[1];
  const expected = sign(await sessionSecret(), payload);
  return safeEqual(parts[2], expected);
}

function cookieHeader(value: string, clear = false): string {
  const secure = published() ? "; Secure" : "";
  if (clear) return `${COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secure}`;
  return `${COOKIE}=${value}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${Math.floor(SESSION_MS / 1000)}${secure}`;
}

function clientKey(request: Request): string {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
}

function allowAttempt(request: Request): boolean {
  const key = clientKey(request);
  const now = Date.now();
  const current = attempts.get(key);
  if (!current || current.resetAt < now) {
    attempts.set(key, { count: 1, resetAt: now + 10 * 60 * 1000 });
    return true;
  }
  current.count += 1;
  return current.count <= 8;
}

async function readNames(): Promise<Record<string, string>> {
  const rows = await sql<{ id: string; name: string }>("select id, name from catalog_names");
  const names: Record<string, string> = {};
  for (const row of rows) {
    if (NAME_IDS.has(row.id) && row.name.trim()) names[row.id] = row.name;
  }
  return names;
}

function cleanName(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const name = value.trim().replace(/\s+/g, " ");
  if (!name || name.length > 80) return null;
  for (const char of name) {
    if (char.charCodeAt(0) < 32) return null;
  }
  return name;
}

export async function handleNames(request: Request): Promise<Response> {
  if (request.method === "GET") {
    return json({ names: await readNames(), canEdit: await sessionValid(request) });
  }
  if (!sameOriginWrite(request)) return json({ error: "forbidden" }, 403);
  if (!(await sessionValid(request))) return json({ error: "unauthorized" }, 401);

  if (request.method === "DELETE") {
    await sql("delete from catalog_names");
    return json({ names: {}, canEdit: true });
  }

  if (request.method === "PUT") {
    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return json({ error: "invalid" }, 400);
    }
    const record = body && typeof body === "object" ? (body as Record<string, unknown>) : {};
    const id = typeof record.id === "string" ? record.id : "";
    const name = cleanName(record.name);
    if (!NAME_IDS.has(id) || !name) return json({ error: "invalid" }, 400);
    await sql(
      "insert into catalog_names (id, name) values ($1, $2) on conflict (id) do update set name = excluded.name",
      [id, name],
    );
    return json({ names: await readNames(), canEdit: true });
  }

  return json({ error: "method" }, 405);
}

export async function handleOwner(request: Request): Promise<Response> {
  if (request.method === "GET") {
    const key = await ownerKey();
    return json({ canEdit: await sessionValid(request), unlockAvailable: key !== "" });
  }
  if (!sameOriginWrite(request)) return json({ error: "forbidden" }, 403);

  if (request.method === "DELETE") {
    return json({ canEdit: false }, 200, { "set-cookie": cookieHeader("", true) });
  }

  if (request.method === "POST") {
    if (!allowAttempt(request)) return json({ error: "rate_limited" }, 429);
    const expected = await ownerKey();
    if (!expected) return json({ error: "unavailable" }, 503);
    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return json({ error: "invalid" }, 400);
    }
    const submitted = body && typeof body === "object" ? (body as Record<string, unknown>).key : "";
    if (typeof submitted !== "string" || !safeEqual(submitted, expected)) {
      return json({ error: "unauthorized" }, 401);
    }
    const token = await issueSession();
    return json({ canEdit: true }, 200, { "set-cookie": cookieHeader(token) });
  }

  return json({ error: "method" }, 405);
}
