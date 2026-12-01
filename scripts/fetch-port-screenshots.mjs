#!/usr/bin/env node
// Adds real port screenshots from the project's GitHub repository or website.
// It never uses original-game snapshots as a substitute.
//
// Usage:
//   node scripts/fetch-port-screenshots.mjs --system=nes,snes,ps1
//   node scripts/fetch-port-screenshots.mjs --system=nes,snes,ps1 --apply
import fs from "node:fs";
import path from "node:path";

const DIR = "src/content/ports";
const SKIP = new Set(["index.ts", "meta.ts", "console-logos.ts"]);
const SYSTEMS = {
  nes: "Nintendo Entertainment System",
  snes: "Super Nintendo",
  ps1: "PlayStation",
  n64: "Nintendo 64",
  genesis: "Sega Mega Drive / Genesis",
  gba: "Game Boy Advance",
  ps2: "PlayStation 2",
  gamecube: "GameCube",
  "gamecube-alt": "Nintendo GameCube",
  gb: "Game Boy",
  psp: "PlayStation Portable",
  nds: "Nintendo DS",
  n3ds: "Nintendo 3DS",
  wii: "Wii",
  wiiu: "Wii U",
  ps3: "PlayStation 3",
  xbox: "Xbox",
  dreamcast: "Dreamcast",
  saturn: "Sega Saturn",
  arcade: "Arcade",
};
const args = process.argv.slice(2);
const apply = args.includes("--apply");
const systemArg = args.find((a) => a.startsWith("--system="))?.split("=")[1];
const requested = (systemArg ?? "nes,snes,ps1").split(",").map((s) => s.trim());
const labels = requested.map((k) => SYSTEMS[k]).filter(Boolean);

const IMG = /\.(png|jpe?g|webp|gif)$/i;
const GOOD = /(screenshot|gameplay|capture)/i;
const BAD = /(logo|icon|banner|badge|header|cover|boxart|box_art|favicon|avatar|sprite|font|tileset|comparison|launcher|qr|splash|portrait|widescreen|debugger|editor|cheat|oboe|fxlab|third_party|vendor|libretro|asm-differ|tools\/|tests\/|artifacts|fixture|studio|debug|folder|game-data|closeup-art|intro_movie|presentation|\.bmp)/i;
const ALLOWED_HOSTS = new Set([
  "raw.githubusercontent.com",
  "user-images.githubusercontent.com",
  "github.com",
  "i.imgur.com",
  "i.ibb.co",
  "img.itch.zone",
  "cdn2.steamgriddb.com",
  "cdn.cloudflare.steamstatic.com",
  "shared.akamai.steamstatic.com",
  "images.launchbox-app.com",
]);

function rawUrl(repo, branch, file) {
  return `https://raw.githubusercontent.com/${repo}/${branch}/${file.split("/").map(encodeURIComponent).join("/")}`;
}

async function imageOk(url) {
  try {
    const res = await fetch(url, { method: "HEAD" });
    return res.ok && /^image\//i.test(res.headers.get("content-type") ?? "");
  } catch {
    return false;
  }
}

function score(file) {
  let s = 0;
  if (/screenshot/i.test(file)) s += 5;
  if (/gameplay|capture/i.test(file)) s += 4;
  if (/preview/i.test(file)) s += 2;
  if (/(docs|assets|media)\//i.test(file)) s += 1;
  if (/\.(gif)$/i.test(file)) s += 1;
  return s;
}

const repoCache = new Map();

async function repoImages(repo) {
  if (repoCache.has(repo)) return repoCache.get(repo);
  const res = await fetch(`https://ungh.cc/repos/${repo}/files/HEAD`);
  if (!res.ok) {
    repoCache.set(repo, []);
    return [];
  }
  const json = await res.json();
  const branch = json.meta?.branch ?? "HEAD";
  const result = (json.files || [])
    .map((x) => x.path)
    .filter((p) => IMG.test(p) && GOOD.test(p) && !BAD.test(p))
    .sort((a, b) => score(b) - score(a))
    .slice(0, 4)
    .map((file) => ({ url: rawUrl(repo, branch, file), credit: repo, file }));
  repoCache.set(repo, result);
  return result;
}

async function readmeImages(repo) {
  for (const branch of ["HEAD", "main", "master"]) {
    const res = await fetch(`https://raw.githubusercontent.com/${repo}/${branch}/README.md`);
    if (!res.ok) continue;
    const text = await res.text();
    const found = [];
    for (const m of text.matchAll(/!\[([^\]]*)\]\(([^)\s]+)/g)) {
      found.push({ alt: m[1], url: m[2] });
    }
    for (const m of text.matchAll(/<img[^>]+src=["']([^"']+)["'][^>]*>/gi)) {
      found.push({ alt: "", url: m[1] });
    }
    return found
      .filter(
        (x) =>
          IMG.test(x.url) &&
          GOOD.test(`${x.alt} ${x.url}`) &&
          !BAD.test(`${x.alt} ${x.url}`) &&
          !/logo|icon|badge|banner|avatar|sprite|font/i.test(`${x.alt} ${x.url}`),
      )
      .map((x) => {
        let url = x.url.split("#")[0].split("?")[0];
        if (url.startsWith("//")) url = `https:${url}`;
        if (url.startsWith("./")) url = url.slice(2);
        if (url.startsWith("/")) url = url.slice(1);
        if (!/^https?:/i.test(url)) url = rawUrl(repo, branch, url);
        else if (/^https:\/\/github\.com\/[^/]+\/[^/]+\/blob\//.test(url)) {
          url = url.replace("https://github.com/", "https://raw.githubusercontent.com/").replace("/blob/", "/");
        }
        return { url, credit: repo };
      })
      .filter((x) => {
        try {
          const u = new URL(x.url);
          if (!ALLOWED_HOSTS.has(u.host)) return false;
          if (u.host === "raw.githubusercontent.com") {
            const [owner, name] = u.pathname.split("/").filter(Boolean);
            if (`${owner}/${name}`.toLowerCase() !== repo.toLowerCase()) return false;
          }
          return true;
        } catch {
          return false;
        }
      });
  }
  return [];
}

function block(game, images) {
  const lines = images.slice(0, 2).map((img) => {
    const alt = `${game} port screenshot`.slice(0, 120);
    return `    {\n      src: "${img.url}",\n      alt: ${JSON.stringify(alt)},\n      credit: ${JSON.stringify(img.credit.slice(0, 80))},\n    },`;
  });
  return `  screenshots: [\n${lines.join("\n")}\n  ],\n`;
}

let total = 0;
for (const file of fs.readdirSync(DIR)) {
  if (!file.endsWith(".ts") || SKIP.has(file)) continue;
  const full = path.join(DIR, file);
  let text = fs.readFileSync(full, "utf8");
  const systems = text.match(/originalSystems:\s*\[([^\]]+)\]/)?.[1] ?? "";
  if (!labels.some((l) => systems.includes(`"${l}"`))) continue;
  if (/screenshots:\s*\[/.test(text)) continue;
  const repo = text.match(/https:\/\/github\.com\/([A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+)/)?.[1];
  if (!repo) continue;
  const game = text.match(/game:\s*"([^"]+)"/)?.[1];
  if (!game) continue;

  let images = await repoImages(repo);
  if (images.length === 0) images = await readmeImages(repo);
  images = images.filter((x) => x.url.startsWith("https://"));
  if (images.length === 0) continue;
  const ok = await imageOk(images[0].url);
  if (!ok) continue;

  if (apply) {
    const b = block(game, images);
    if (/cover:\s*\{/.test(text)) text = text.replace(/\n  cover:\s*\{/, `\n${b}  cover: {`);
    else text = text.replace(/\n\};\s*$/, `\n${b}};\n`);
    fs.writeFileSync(full, text, "utf8");
  }
  total++;
  console.log(`${apply ? "add" : "would add"}\t${repo}\t${game}\t${images[0].url}`);
}
console.log(`\n${apply ? "added" : "would add"} ${total} port screenshot sets`);
