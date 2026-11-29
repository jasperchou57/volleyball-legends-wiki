import assert from "node:assert/strict";
import { readFile, readdir, stat, access } from "node:fs/promises";
import { join } from "node:path";

const read = path => readFile(join("out", path), "utf8");
const marker = JSON.parse(await read("deployment.json"));
const codes = JSON.parse(await read("api/code-status"));
assert.equal(marker.provider, "cloudflare-pages");
assert.equal(marker.project, "volleyball-legends-wiki");
assert.match(marker.commit, /^[a-f0-9]{40}$/);
assert.equal(marker.codeDataRevision, codes.revision);
const html = await read("codes.html");
assert.match(html, /<h1\b[^>]*>Volleyball Legends Codes<\/h1>/);
assert.ok(html.includes('href="https://www.volleyballlegends.wiki/codes"'));
assert.ok(html.includes(`All ${codes.active.length} working Volleyball Legends codes`));
assert.ok(!/<meta[^>]+name="robots"[^>]+content="[^"]*noindex/.test(html));
const schemas = [...html.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)].map(match => JSON.parse(match[1]));
assert.ok(schemas.some(schema => schema["@type"] === "WebPage"));
await access("out/404.html");
const redirects = (await read("_redirects")).split("\n").filter(line => line && !line.startsWith("#")).map(line => line.split(/\s+/));
for (const [source, destination, code] of redirects) {
  assert.ok(source.startsWith("/") && destination.startsWith("/") && source !== destination);
  assert.ok(["301", "302", "303", "307", "308"].includes(code));
  await access(join("out", destination.slice(1) + ".html"));
}
assert.ok(redirects.some(([from, to]) => from === "/compare" && to === "/tools/style-compare"));
assert.ok(redirects.some(([from, to]) => from === "/guides/leveling" && to === "/guides/beginner"));
assert.ok((await readFile("out/opengraph-image")).subarray(0, 4).equals(Buffer.from([137, 80, 78, 71])));
let files = 0;
async function checkFiles(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) await checkFiles(path);
    else { files++; assert.ok((await stat(path)).size <= 25 * 1024 * 1024, `Pages asset too large: ${path}`); }
  }
}
await checkFiles("out");
assert.ok(files <= 20000, "Pages Free file limit exceeded");
console.log(`Pages artifact checks passed: ${files} files, ${redirects.length} redirects, ${codes.active.length} active code records.`);
