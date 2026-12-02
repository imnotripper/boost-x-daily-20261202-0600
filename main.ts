// Boost-X entry program (Node 22, standard library only).
//
// The entry is four posts of our own on X, all from one public account,
// each quoting (or directly replying to) a different one of make.fun's
// newest posts on x.com/makefunai, with make.fun / @makefunai and one of
// our play codes in each post's own words. The house reads POSTS.json from
// this repository and each post's reposts, quotes and likes from X itself;
// nothing this program writes is scored.
//
// What this program does: read POSTS.json at the repository root, check
// the list is well-formed (1-4 addresses, each a real x.com/twitter.com
// status URL with an 18-19 digit id, no post named twice), copy it to the
// output directory, and exit 0 only when every check passes.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const POSTS_PATH = join(BOT_DIR, 'POSTS.json');

// A post address: https://x.com/<handle>/status/<id> (twitter.com, www. or
// mobile. prefixes, and /i/web/status/<id> are read the same way).
const ADDRESS =
  /^(?:https?:\/\/)?(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/(?:i\/web\/status\/|([A-Za-z0-9_]+)\/status\/)(\d{18,19})(?:[?#].*)?$/;

function fail(message: string): never {
  console.error(`POSTS.json invalid: ${message}`);
  process.exit(1);
}

let raw: string;
try {
  raw = readFileSync(POSTS_PATH, 'utf8');
} catch (err) {
  fail(`cannot be read from ${POSTS_PATH}: ${(err as Error).message}`);
}

if (Buffer.byteLength(raw, 'utf8') > 16 * 1024) {
  fail('larger than 16 KiB');
}

let data: unknown;
try {
  data = JSON.parse(raw);
} catch {
  fail('not valid JSON');
}

if (
  typeof data !== 'object' ||
  data === null ||
  !Array.isArray((data as { posts?: unknown }).posts)
) {
  fail('must be an object of the form {"posts": [...]}');
}

const posts = (data as { posts: unknown[] }).posts;
if (posts.length < 1 || posts.length > 4) {
  fail(`must name 1 to 4 posts, found ${posts.length}`);
}

const seen = new Set<string>();
let handle: string | null = null;
for (const item of posts) {
  if (typeof item !== 'string') {
    fail('every entry must be a URL string');
  }
  const match = ADDRESS.exec(item.trim());
  if (!match) {
    fail(`not a post address: ${item}`);
  }
  // The gate requires every post from one X account: refuse a mixed list.
  const itemHandle = match[1] ? match[1].toLowerCase() : null;
  if (itemHandle !== null) {
    if (handle === null) {
      handle = itemHandle;
    } else if (itemHandle !== handle) {
      fail(`posts from more than one account: ${handle} and ${itemHandle}`);
    }
  }
  if (seen.has(match[2])) {
    fail(`post ${match[2]} named twice`);
  }
  seen.add(match[2]);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(POSTS_PATH, join(OUTPUT_DIR, 'POSTS.json'));
console.log(
  `OK: ${posts.length} post(s) validated, POSTS.json copied to ${OUTPUT_DIR}`,
);
