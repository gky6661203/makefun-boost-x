// Boost make.fun's newest posts on X — entry validator (Node 22, stdlib only, no network)
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const here = dirname(fileURLToPath(import.meta.url));
const raw = JSON.parse(readFileSync(join(here, "POSTS.json"), "utf8"));
const posts = Array.isArray(raw) ? raw : raw.posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  throw new Error("POSTS.json must list between 1 and 4 post URLs");
}
const seen = new Set();
let account = "";
for (const p of posts) {
  const m = String(p).match(/^https:\/\/(?:x|twitter)\.com\/([A-Za-z0-9_]{1,15})\/status\/(\d+)\/?$/);
  if (!m) throw new Error("Not an X post URL: " + p);
  if (m[1].toLowerCase() === "makefunai") throw new Error("Posts must not be @makefunai's own");
  if (!account) account = m[1].toLowerCase();
  if (m[1].toLowerCase() !== account) throw new Error("All posts must come from one X account");
  if (seen.has(m[2])) throw new Error("Duplicate post: " + p);
  seen.add(m[2]);
}
console.log("OK: " + posts.length + " post(s) from @" + account);
for (const p of posts) console.log(" -", p);
