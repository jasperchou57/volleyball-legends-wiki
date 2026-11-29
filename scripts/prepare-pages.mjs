import { readdir, readFile, rm, writeFile, access } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import { join, relative } from "node:path";
import { loadSiteModule } from "./lib/load-site-module.mjs";

// Keep the HTTP behavior of Next's generated routes when serving exported files.
const hosting = JSON.parse(await readFile("hosting.json", "utf8"));
const app = ".next/server/app";
const redirects = [];
let removed404s = 0;
async function visit(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) { await visit(path); continue; }
    if (!entry.name.endsWith(".meta")) continue;
    const route = "/" + relative(app, path).replace(/\.meta$/, "");
    const meta = JSON.parse(await readFile(path, "utf8"));
    const location = meta.headers?.location;
    if ([301, 302, 303, 307, 308].includes(meta.status) && location) {
      if (!location.startsWith("/") || location.startsWith("//") || /\s/.test(location)) throw Error("invalid-static-redirect");
      redirects.push([route, location, meta.status], [route + "/", location, meta.status]);
    }
    if (meta.status === 404 && route !== "/_not-found") {
      for (const extension of [".html", ".txt"]) await rm(join("out", route.slice(1) + extension), { force: true });
      removed404s++;
    }
  }
}
await visit(app);
await access("out/404.html"); // Prevent the host's SPA fallback from returning 200 for missing URLs.
redirects.sort((a, b) => a[0].localeCompare(b[0]));
await writeFile("out/_redirects", "# Generated from Next.js route metadata.\n" + redirects.map(row => row.join(" ")).join("\n") + "\n");
await writeFile("out/_headers", `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin

/_next/static/*
  Cache-Control: public, max-age=31536000, immutable

/api/code-status
  Content-Type: application/json; charset=utf-8
  Cache-Control: no-store

/deployment.json
  Cache-Control: no-store
  X-Robots-Tag: noindex

/opengraph-image
  Content-Type: image/png

https://${hosting.project}.pages.dev/*
  X-Robots-Tag: noindex

https://:branch.${hosting.project}.pages.dev/*
  X-Robots-Tag: noindex
`);
const commit = process.env.CF_PAGES_COMMIT_SHA || execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8" }).trim();
if (!/^[a-f0-9]{40}$/.test(commit)) throw Error("invalid-deployment-commit");
const { codeDataRevision } = loadSiteModule("src/data/codes-automation.ts");
await writeFile("out/deployment.json", JSON.stringify({ provider: hosting.provider, project: hosting.project, commit, codeDataRevision }) + "\n");
console.log(`Pages export prepared: ${redirects.length} redirects; ${removed404s} explicit 404 route(s); commit ${commit.slice(0, 7)}.`);
