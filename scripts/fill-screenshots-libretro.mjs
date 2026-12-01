#!/usr/bin/env node
// Adds Libretro gameplay screenshots to catalog entries that lack them.
// Usage:
//   node scripts/fill-screenshots-libretro.mjs --system nes [--apply]
//   node scripts/fill-screenshots-libretro.mjs --system snes,ps1 --apply
//
// It only writes files; run `npm run validate` afterwards.
import fs from "node:fs";
import path from "node:path";

const DIR = "src/content/ports";
const SKIP = new Set(["index.ts", "meta.ts", "console-logos.ts"]);
const SYSTEMS = {
  nes: {
    label: "Nintendo Entertainment System",
    repo: "Nintendo_-_Nintendo_Entertainment_System",
  },
  snes: {
    label: "Super Nintendo",
    repo: "Nintendo_-_Super_Nintendo_Entertainment_System",
  },
  ps1: {
    label: "PlayStation",
    repo: "Sony_-_PlayStation",
  },
  n64: {
    label: "Nintendo 64",
    repo: "Nintendo_-_Nintendo_64",
  },
  genesis: {
    label: "Sega Mega Drive / Genesis",
    repo: "Sega_-_Mega_Drive_-_Genesis",
  },
  gba: {
    label: "Game Boy Advance",
    repo: "Nintendo_-_Game_Boy_Advance",
  },
  ps2: {
    label: "PlayStation 2",
    repo: "Sony_-_PlayStation_2",
  },
  gamecube: {
    label: "GameCube",
    repo: "Nintendo_-_GameCube",
  },
  "gamecube-alt": {
    label: "Nintendo GameCube",
    repo: "Nintendo_-_GameCube",
  },
  dreamcast: {
    label: "Dreamcast",
    repo: "Sega_-_Dreamcast",
  },
  gb: {
    label: "Game Boy",
    repo: "Nintendo_-_Game_Boy",
  },
  psp: {
    label: "PlayStation Portable",
    repo: "Sony_-_PlayStation_Portable",
  },
  saturn: {
    label: "Sega Saturn",
    repo: "Sega_-_Saturn",
  },
  xbox: {
    label: "Xbox",
    repo: "Microsoft_-_Xbox",
  },
  nds: {
    label: "Nintendo DS",
    repo: "Nintendo_-_Nintendo_DS",
  },
  n3ds: {
    label: "Nintendo 3DS",
    repo: "Nintendo_-_Nintendo_3DS",
  },
  ps3: {
    label: "PlayStation 3",
    repo: "Sony_-_PlayStation_3",
  },
  wii: {
    label: "Wii",
    repo: "Nintendo_-_Wii",
  },
  wiiu: {
    label: "Wii U",
    repo: "Nintendo_-_Wii_U",
  },
  gamegear: {
    label: "Game Gear",
    repo: "Sega_-_Game_Gear",
  },
  virtualboy: {
    label: "Virtual Boy",
    repo: "Nintendo_-_Virtual_Boy",
  },
  sega32x: {
    label: "Sega 32X",
    repo: "Sega_-_32X",
  },
  mastersystem: {
    label: "Sega Master System",
    repo: "Sega_-_Master_System_-_Mark_III",
  },
  wonderswan: {
    label: "WonderSwan",
    repo: "Bandai_-_WonderSwan",
  },
  neogeopocket: {
    label: "Neo Geo Pocket",
    repo: "SNK_-_Neo_Geo_Pocket_Color",
  },
};

const args = process.argv.slice(2);
const apply = args.includes("--apply");
const systemArg = args.find((a) => a.startsWith("--system="))?.split("=")[1];
const requested = (systemArg ?? "nes,snes,ps1").split(",").map((s) => s.trim());
const systems = requested.map((key) => ({ key, ...SYSTEMS[key] })).filter((s) => s.label);

function normalize(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function baseName(file) {
  return file
    .replace(/\.png$/i, "")
    .replace(/\s*[\(\[][^)\]]*[\)\]]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tokens(value) {
  return new Set(normalize(value).split(" ").filter(Boolean));
}

function jaccard(a, b) {
  const A = tokens(a);
  const B = tokens(b);
  if (A.size === 0 || B.size === 0) return 0;
  let shared = 0;
  for (const t of A) if (B.has(t)) shared++;
  return shared / (A.size + B.size - shared);
}

function regionRank(file) {
  if (/\(USA\)/i.test(file)) return 5;
  if (/\(World\)/i.test(file)) return 4;
  if (/\(Europe\)/i.test(file)) return 3;
  if (/\(Japan\)/i.test(file)) return 2;
  return 1;
}

function badTag(file) {
  return /\(\s*(Demo|Video Demo|Proto|Prototype|Beta|Sample|Kiosk|Unl|Hack|Bootleg|Pirate|Translated|Dublado|DPAD|19xx)[^)]*\)|\[[a-z][^\]]*\]/i.test(
    file,
  );
}

async function loadTree(repo) {
  // ungh.cc proxies the repository tree without GitHub's unauthenticated rate limit.
  const proxy = await fetch(`https://ungh.cc/repos/libretro-thumbnails/${repo}/files/master`);
  if (proxy.ok) {
    const json = await proxy.json();
    return json.files
      .map((x) => x.path)
      .filter((p) => p.startsWith("Named_Snaps/"))
      .map((p) => p.slice("Named_Snaps/".length));
  }
  const res = await fetch(
    `https://api.github.com/repos/libretro-thumbnails/${repo}/git/trees/master?recursive=1`,
    { headers: { "User-Agent": "OpenPortsGames/1.0" } },
  );
  if (!res.ok) throw new Error(`${repo}: HTTP ${res.status}`);
  const json = await res.json();
  return json.tree
    .filter((x) => x.type === "blob" && x.path.startsWith("Named_Snaps/"))
    .map((x) => x.path.slice("Named_Snaps/".length));
}

function bestMatch(game, files) {
  const g = normalize(game);
  let best = null;
  for (const file of files) {
    if (badTag(file)) continue;
    const base = baseName(file);
    const candidates = [normalize(base), normalize(file.replace(/\.png$/i, ""))];
    let score = 0;
    for (const c of candidates) {
      if (!c) continue;
      if (c === g) score = 1;
      else score = Math.max(score, jaccard(g, c));
    }
    if (score < 0.9) continue;
    const item = { file, score, region: regionRank(file), length: file.length };
    if (
      !best ||
      item.score > best.score ||
      (item.score === best.score && item.region > best.region) ||
      (item.score === best.score && item.region === best.region && item.length < best.length)
    ) {
      best = item;
    }
  }
  return best;
}

function screenshotBlock(game, file, repo) {
  const url = `https://raw.githubusercontent.com/libretro-thumbnails/${repo}/master/Named_Snaps/${encodeURIComponent(file)}`;
  const alt = `${game} gameplay`.slice(0, 120);
  return `  screenshots: [
    {
      src: "${url}",
      alt: ${JSON.stringify(alt)},
      credit: "Libretro thumbnails",
    },
  ],
`;
}

let totalAdded = 0;
for (const system of systems) {
  console.log(`\n== ${system.key} (${system.label})`);
  const files = await loadTree(system.repo);
  console.log(`libretro snapshots: ${files.length}`);

  let considered = 0;
  let added = 0;
  for (const file of fs.readdirSync(DIR)) {
    if (!file.endsWith(".ts") || SKIP.has(file)) continue;
    const full = path.join(DIR, file);
    let text = fs.readFileSync(full, "utf8");
    if (/screenshots:\s*\[/.test(text)) continue;
    const systemsMatch = text.match(/originalSystems:\s*\[([^\]]+)\]/);
    if (!systemsMatch || !systemsMatch[1].includes(`"${system.label}"`)) continue;
    const game = text.match(/game:\s*"([^"]+)"/)?.[1];
    if (!game) continue;
    considered++;
    const match = bestMatch(game, files);
    if (!match) continue;

    const block = screenshotBlock(game, match.file, system.repo);
    if (/cover:\s*\{/.test(text)) text = text.replace(/\n  cover:\s*\{/, `\n${block}  cover: {`);
    else text = text.replace(/\n\};\s*$/, `\n${block}};\n`);

    if (apply) fs.writeFileSync(full, text, "utf8");
    added++;
    console.log(`${apply ? "add" : "would add"}\t${game}\t${match.file}`);
  }
  console.log(`${system.key}: ${added}/${considered} matched`);
  totalAdded += added;
}
console.log(`\n${apply ? "added" : "would add"} ${totalAdded} screenshots`);
if (!apply) console.log("Run again with --apply to write changes.");
