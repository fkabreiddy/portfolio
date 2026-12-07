// Injects the server-rendered HTML of <App /> into dist/index.html so search
// engines and link previews get real content without running JavaScript.
import { readFile, rm, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const dist = resolve("dist");
const serverDir = resolve("dist-ssr");
const templatePath = resolve(dist, "index.html");

const { render } = await import(pathToFileURL(resolve(serverDir, "entry-server.js")).href);
const template = await readFile(templatePath, "utf-8");

if (!template.includes("<!--app-html-->")) {
  throw new Error("Placeholder <!--app-html--> not found in dist/index.html");
}

await writeFile(templatePath, template.replace("<!--app-html-->", render()));
await rm(serverDir, { recursive: true, force: true });

console.log("✓ Prerendered dist/index.html");
