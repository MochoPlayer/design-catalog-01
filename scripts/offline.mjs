import { readFile, writeFile } from "node:fs/promises";

// Chrome blocks external ES modules on file URLs. Keep the hosted build intact.
const root = new URL("../dist/", import.meta.url);
const html = await readFile(new URL("index.html", root), "utf8");
const entry = html.match(/<script type="module"[^>]* src="(\.\/assets\/[^"]+\.js)"><\/script>/);
if (!entry) throw new Error("Cannot find the Vite entry script in dist/index.html");
const js = await readFile(new URL(entry[1], root), "utf8");
const offline = html.replace(entry[0], () =>
  '<script type="module">' + js.replaceAll("</script", "<\\/script") + "</script>"
).replace('<link rel="stylesheet" crossorigin ', '<link rel="stylesheet" ');
await writeFile(new URL("offline.html", root), offline);