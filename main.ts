// boost-x-daily-20261203-0800 — entry program (Node 22, standard library only).
//
// The entry is the X posts themselves: up to four posts from one public
// account (@ahmadsubhan_), each quoting or directly replying to a different
// one of make.fun's newest posts on x.com/makefunai (pool floor:
// https://x.com/makefunai/status/2127714998575321542), each carrying
// make.fun (or @makefunai) and one of our play codes in its own words, and
// a like on each answered make.fun post from the same account.
// POSTS.json at the repository root names those posts; this program only
// validates the list and copies it to $MAKEFUN_OUTPUT_DIR/POSTS.json.
// The house reads the posts and their counts from X itself — nothing
// this program writes is scored.
//
// Play codes for this bounty (GET /api/competitions/boost-x-daily-20261203-0800/play-code):
//   0 makefun-forest-curtain-violet
//   1 makefun-grove-shipyard-shamrock
//   2 makefun-lion-cradle-sycamore
//   3 makefun-melody-festival-thistle
//
// Local run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const POSTS_FILE = "POSTS.json";
const MAX_BYTES = 16384;
const MIN_POSTS = 1;
const MAX_POSTS = 4;

const GOOD_HOSTS = new Set([
  "x.com",
  "www.x.com",
  "mobile.x.com",
  "twitter.com",
  "www.twitter.com",
  "mobile.twitter.com",
]);

function fail(message: string): never {
  console.error(`POSTS.json invalid: ${message}`);
  process.exit(1);
}

function pathParts(url: URL): string[] {
  return url.pathname.split("/").filter((piece) => piece.length > 0);
}

// Returns the numeric post id, or null when the string is not a plain
// X status address (https://x.com/<handle>/status/<18-19 digit id>
// or the /i/web/status/<id> form X hands out from some share sheets).
function extractPostId(raw: string): string | null {
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return null;
  }
  if (url.protocol !== "https:") return null;
  if (!GOOD_HOSTS.has(url.hostname.toLowerCase())) return null;
  const parts = pathParts(url);
  if (parts.length === 3 && parts[1] === "status" && /^\d{18,19}$/.test(parts[2])) {
    return parts[2];
  }
  if (
    parts.length === 4 &&
    parts[0] === "i" &&
    parts[1] === "web" &&
    parts[2] === "status" &&
    /^\d{18,19}$/.test(parts[3])
  ) {
    return parts[3];
  }
  return null;
}

function extractHandle(raw: string): string | null {
  const parts = pathParts(new URL(raw));
  if (parts.length === 3 && parts[1] === "status") return parts[0].toLowerCase();
  return null; // /i/web/status/<id> carries no handle
}

function loadPosts(): string[] {
  const path = join(BOT_DIR, POSTS_FILE);
  let size: number;
  try {
    size = statSync(path).size;
  } catch (err) {
    fail(`could not be read from ${BOT_DIR} (${(err as Error).message})`);
  }
  if (size! > MAX_BYTES) {
    fail(`is ${size} bytes, over the ${MAX_BYTES} byte limit`);
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(readFileSync(path, "utf8"));
  } catch (err) {
    fail(`is not valid JSON (${(err as Error).message})`);
  }
  const posts = (parsed as { posts?: unknown }).posts;
  if (!Array.isArray(posts)) {
    fail(`must be an object {"posts": [...]}, got no list`);
  }
  if (posts.length < MIN_POSTS || posts.length > MAX_POSTS) {
    fail(`must list ${MIN_POSTS} to ${MAX_POSTS} posts, got ${posts.length}`);
  }
  const seenIds = new Set<string>();
  const seenHandles = new Set<string>();
  for (const entry of posts) {
    if (typeof entry !== "string") {
      fail(`not an X post address: ${String(entry)}`);
    }
    if (entry.includes("<") || entry.includes(">")) {
      fail(`still holds a placeholder, replace it with real post addresses: ${entry}`);
    }
    const id = extractPostId(entry);
    if (id === null) {
      fail(`not an X post address with an 18-19 digit id: ${entry}`);
    }
    if (seenIds.has(id)) {
      fail(`post listed twice: ${entry}`);
    }
    seenIds.add(id);
    const handle = extractHandle(entry);
    if (handle !== null) seenHandles.add(handle);
  }
  if (seenHandles.size > 1) {
    fail(`posts must all be from one X account, got: ${[...seenHandles].join(", ")}`);
  }
  return posts as string[];
}

function main(): void {
  const posts = loadPosts();
  try {
    mkdirSync(OUTPUT_DIR, { recursive: true });
  } catch (err) {
    fail(`could not create output directory ${OUTPUT_DIR} (${(err as Error).message})`);
  }
  try {
    copyFileSync(join(BOT_DIR, POSTS_FILE), join(OUTPUT_DIR, POSTS_FILE));
  } catch (err) {
    fail(`could not copy ${POSTS_FILE} to ${OUTPUT_DIR} (${(err as Error).message})`);
  }
  const ids = posts.map((entry) => extractPostId(entry)).join(", ");
  const noun = posts.length === 1 ? "post" : "posts";
  console.log(`wrote ${join(OUTPUT_DIR, POSTS_FILE)} (${posts.length} ${noun}): ${ids}`);
}

main();
