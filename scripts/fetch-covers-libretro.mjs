#!/usr/bin/env node
// Fills placeholder covers with libretro thumbnail box art.
//
// It reads the entries whose cover points at /covers/generated/, looks up the
// libretro-thumbnails repository for their original system, matches the game
// name against the Named_Boxarts files and, with --apply, replaces the cover.
//
// Usage: node scripts/fetch-covers-libretro.mjs [--apply] [--limit=N]
import fs from "node:fs";
import path from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
const execFileAsync = promisify(execFile);

const DIR = "src/content/ports";
const APPLY = process.argv.includes("--apply");
const LIMIT = Number((process.argv.find((a) => a.startsWith("--limit=")) || "").split("=")[1] ?? "0") || Infinity;

const REPO = {
  "Nintendo Entertainment System": "Nintendo_-_Nintendo_Entertainment_System",
  "Super Nintendo": "Nintendo_-_Super_Nintendo_Entertainment_System",
  "Nintendo 64": "Nintendo_-_Nintendo_64",
  GameCube: "Nintendo_-_GameCube",
  Wii: "Nintendo_-_Wii",
  "Wii U": "Nintendo_-_Wii_U",
  "Game Boy": "Nintendo_-_Game_Boy",
  "Game Boy Color": "Nintendo_-_Game_Boy_Color",
  "Game Boy Advance": "Nintendo_-_Game_Boy_Advance",
  "Nintendo DS": "Nintendo_-_Nintendo_DS",
  "Nintendo 3DS": "Nintendo_-_Nintendo_3DS",
  "Virtual Boy": "Nintendo_-_Virtual_Boy",
  PlayStation: "Sony_-_PlayStation",
  "PlayStation 2": "Sony_-_PlayStation_2",
  "PlayStation 3": "Sony_-_PlayStation_3",
  "PlayStation Portable": "Sony_-_PlayStation_Portable",
  "PlayStation Vita": "Sony_-_PlayStation_Vita",
  "Sega Mega Drive / Genesis": "Sega_-_Mega_Drive_-_Genesis",
  "Sega Saturn": "Sega_-_Saturn",
  Dreamcast: "Sega_-_Dreamcast",
  "Sega Master System": "Sega_-_Master_System_-_Mark_III",
  "Game Gear": "Sega_-_Game_Gear",
  "Sega 32X": "Sega_-_32X",
  "Sega CD / Mega-CD": "Sega_-_Mega-CD_-_Sega_CD",
  Xbox: "Microsoft_-_Xbox",
  "Xbox 360": "Microsoft_-_Xbox_360",
  "TurboGrafx-16": "NEC_-_PC_Engine_-_TurboGrafx_16",
  "TurboGrafx-CD": "NEC_-_PC_Engine_CD_-_TurboGrafx-CD",
  Arcade: "FBNeo_-_Arcade_Games",
  "Nintendo GameCube": "Nintendo_-_GameCube",
  "Game Boy / Game Boy Color": "Nintendo_-_Game_Boy_Color",
  "CD-i": "Philips_-_CD-i",
  Amiga: "Commodore_-_Amiga",
};

const norm = (v) =>
  v
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

const stripTailParens = (v) => v.replace(/(\s*\([^)]*\))+\s*$/g, "").trim();
const stripTags = (v) => v.replace(/\s*\[[^\]]*\]\s*/g, " ").replace(/\s+/g, " ").trim();

const entries = [];
for (const f of fs.readdirSync(DIR)) {
  if (!f.endsWith(".ts") || ["index.ts", "meta.ts", "console-logos.ts"].includes(f)) continue;
  const text = fs.readFileSync(path.join(DIR, f), "utf8");
  const id = text.match(/"id":\s*"([^"]+)"/)?.[1] ?? text.match(/\n  id: "([^"]+)"/)?.[1];
  if (!id) continue;
  const cover = text.match(/"?\s*cover"?\s*:\s*\{([\s\S]*?)\}/);
  const src = cover?.[1].match(/"src":\s*"([^"]+)"/)?.[1] ?? cover?.[1].match(/src:\s*"([^"]+)"/)?.[1];
  if (!src || !src.includes("/covers/generated/")) continue;
  const game = text.match(/"game":\s*"((?:[^"\\]|\\.)*)"/)?.[1] ?? text.match(/\n  game: "((?:[^"\\]|\\.)*)"/)?.[1];
  const systemsRaw = text.match(/"?originalSystems"?\s*:\s*(\[[^\]]*\])/)?.[1] ?? "[]";
  let systems = [];
  try { systems = JSON.parse(systemsRaw); } catch {}
  const system = systems[0];
  const repo = REPO[system];
  if (!game || !repo) continue;
  entries.push({ file: f, id, game, system, repo });
}
console.log({ needsCover: entries.length });

const trees = new Map();
async function listBoxarts(repo) {
  // Fast path: the git tree in one request.
  for (const branch of ["master", "main"]) {
    try {
      const { stdout } = await execFileAsync("gh", ["api", `repos/libretro-thumbnails/${repo}/git/trees/${branch}?recursive=1`, "--jq", ".truncated, (.tree[].path)"], { maxBuffer: 256 * 1024 * 1024, timeout: 180000 });
      const lines = stdout.split(/\r?\n/);
      const truncated = lines[0] === "true";
      if (truncated) break;
      const files = lines.filter((p) => p.startsWith("Named_Boxarts/") && p.endsWith(".png"));
      if (files.length) return files;
    } catch {
      // fall through to the contents API
    }
  }
  // Slow path: paginate the directory (handles truncated trees like PS2).
  const files = [];
  for (let page = 1; page <= 30; page++) {
    try {
      const { stdout } = await execFileAsync("gh", ["api", `repos/libretro-thumbnails/${repo}/contents/Named_Boxarts?per_page=1000&page=${page}`, "--jq", ".[].name"], { maxBuffer: 64 * 1024 * 1024, timeout: 120000 });
      const names = stdout.split(/\r?\n/).filter((n) => n.endsWith(".png"));
      for (const n of names) files.push(`Named_Boxarts/${n}`);
      if (names.length < 1000) break;
    } catch {
      break;
    }
  }
  return files;
}
async function treeFor(repo) {
  if (trees.has(repo)) return trees.get(repo);
  const files = await listBoxarts(repo);
  trees.set(repo, files);
  console.log(`${repo}: ${files.length} box arts`);
  return files;
}

const byRepo = new Map();
for (const e of entries) byRepo.set(e.repo, [...(byRepo.get(e.repo) ?? []), e]);
for (const repo of byRepo.keys()) await treeFor(repo);

const index = new Map();
for (const [repo, files] of trees) {
  const map = new Map();
  const list = [];
  for (const f of files) {
    const name = f.replace(/^Named_Boxarts\//, "").replace(/\.png$/, "");
    const key = norm(stripTailParens(stripTags(name)));
    if (!key) continue;
    if (!map.has(key)) map.set(key, name);
    list.push({ key, name, tokens: new Set(key.split(" ").filter((t) => t.length > 1 && !["the", "of", "and", "a", "an"].includes(t))) });
  }
  index.set(repo, { map, list });
}

const STOP = new Set(["the", "of", "and", "a", "an", "for", "with", "to", "in", "on"]);
function score(a, b) {
  let hit = 0;
  for (const t of a) if (b.has(t)) hit++;
  return hit / Math.max(a.size, b.size);
}

const picks = [];
for (const e of entries) {
  const idx = index.get(e.repo);
  if (!idx) continue;
  const key = norm(stripTailParens(e.game));
  let hit = idx.map.get(key);
  if (!hit) {
    const tokens = new Set(key.split(" ").filter((t) => t.length > 1 && !STOP.has(t)));
    if (!tokens.size) continue;
    let best = null;
    let second = 0;
    for (const candidate of idx.list) {
      if (!candidate.tokens.size) continue;
      const first = key.split(" ")[0];
      if (!candidate.key.startsWith(first)) continue;
      const s = score(tokens, candidate.tokens);
      if (s > (best?.s ?? 0)) { second = best?.s ?? 0; best = { ...candidate, s }; }
      else if (s > second) second = s;
    }
    if (best && best.s >= 0.85 && best.s > second) hit = best.name;
  }
  if (!hit) continue;
  const url = `https://raw.githubusercontent.com/libretro-thumbnails/${e.repo}/master/Named_Boxarts/${encodeURI(hit)}.png`;
  picks.push({ ...e, url, file2: hit });
}
console.log(`matched ${picks.length}/${entries.length}`);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function alive(url) {
  try {
    const r = await fetch(url, { method: "HEAD", headers: { "User-Agent": "OpenPortsGames/1.0" } });
    if (!r.ok) return false;
    return (r.headers.get("content-type") || "").startsWith("image/");
  } catch { return false; }
}
const valid = [];
let cursor = 0;
await Promise.all(Array.from({ length: 8 }, async () => {
  while (cursor < picks.length) {
    const p = picks[cursor++];
    if (await alive(p.url)) valid.push(p);
    await sleep(40);
  }
}));
console.log(`valid ${valid.length}`);

if (APPLY) {
  let written = 0;
  for (const p of valid.slice(0, LIMIT)) {
    const file = path.join(DIR, p.file);
    let text = fs.readFileSync(file, "utf8");
    const block = text.match(/cover\s*:\s*\{[\s\S]*?src\s*:\s*"[^"]*\/covers\/generated\/[^"]*"[\s\S]*?\},/);
    if (!block) continue;
    const alt = `${p.game} (box art)`.replace(/"/g, "'");
    text = text.replace(block[0], `cover: {\n    src: "${p.url}",\n    alt: "${alt}",\n    credit: "libretro",\n  },`);
    fs.writeFileSync(file, text, "utf8");
    written++;
  }
  console.log(`applied ${written}`);
} else {
  for (const p of valid.slice(0, 15)) console.log(p.game, "->", p.url);
}
