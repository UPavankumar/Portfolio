// Renders every route to static HTML after `vite build`, so text is in the page
// before JavaScript runs (faster first paint, and search engines read it directly).
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const template = readFileSync(join(dist, "index.html"), "utf8");
const { render, routes } = await import(pathToFileURL(join(root, "dist-ssr", "entry-server.js")).href);

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

for (const r of routes) {
  const body = await render(r.path);
  const html = template
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(r.title)}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${esc(r.description)}$2`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1https://pavan-kumar.is-a.dev${r.path === "/" ? "/" : r.path}$2`)
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`);
  const out = r.path === "/" ? join(dist, "index.html") : join(dist, r.path.slice(1), "index.html");
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
  console.log(`prerendered ${r.path}`);
}
// The host serves this file, with a real 404 status, for any URL we did not prerender above.
const notFoundBody = await render("/404");
const notFoundHtml = template
  .replace(/<title>[^<]*<\/title>/, "<title>Page not found | Pavan Kumar</title>")
  .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, "$1That page does not exist on Pavan Kumar's site.$2")
  .replace('<div id="root"></div>', `<div id="root">${notFoundBody}</div>`);
writeFileSync(join(dist, "404.html"), notFoundHtml);
console.log("prerendered 404.html");

rmSync(join(root, "dist-ssr"), { recursive: true, force: true });

