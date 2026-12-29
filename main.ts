// BOOST entry for boost-x-daily-20261228-2000.
// The entry itself is four organic quote posts on X. This program only
// validates POSTS.json offline and prints the list it finds, so the repo
// is self-checking without any network access.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "POSTS.json"), "utf8");
const data = JSON.parse(raw) as { posts?: unknown };

if (!Array.isArray(data.posts)) {
  throw new Error("POSTS.json must hold a posts array");
}
const posts = data.posts as unknown[];
if (posts.length < 1 || posts.length > 4) {
  throw new Error("POSTS.json must name between 1 and 4 posts");
}

const pattern = /^https:\/\/x\.com\/RansWebThree\/status\/(\d+)$/;
const seen = new Set<string>();
for (const post of posts) {
  const match = typeof post === "string" ? pattern.exec(post) : null;
  if (!match) {
    throw new Error(`bad post address: ${String(post)}`);
  }
  if (seen.has(match[1])) {
    throw new Error(`duplicate post id: ${match[1]}`);
  }
  seen.add(match[1]);
}

console.log(`boost-x-daily-20261228-2000: ${posts.length} posts`);
for (const post of posts) {
  console.log(post as string);
}
