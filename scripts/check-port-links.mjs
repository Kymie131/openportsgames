#!/usr/bin/env node
// Checks every source URL in the port catalog and reports dead links.
//
// Usage:
//   node scripts/check-port-links.mjs            # report only
//   node scripts/check-port-links.mjs --apply    # mark sourceDead on entries whose sources are all dead
//   node scripts/check-port-links.mjs --unmark   # remove sourceDead when at least one source is alive
//
// Writes docs/link-audit.json with the full result set.
import fs from "node:fs";
import path from "node:path";

const DIR = path.join(process.cwd(), "src/content/ports");
const OUT = path.join(process.cwd(), "docs/link-audit.json");
const APPLY = process.argv.includes("--apply");
const UNMARK = process.argv.includes("--unmark");
const CONCURRENCY = 12;
const TIMEOUT_MS = 20000;

const files = fs.readdirSync(DIR).filter((f) => f.endsWith(".ts") && !["index.ts", "meta.ts", "console-logos.ts"].includes(f));
const entries = [];
for (const file of files) {
  const text = fs.readFileSync(path.join(DIR, file), "utf8");
  const id = text.match(/"id":\s*"([^"]+)"/)?.[1] ?? text.match(/\n  id: "([^"]+)"/)?.[1];
  if (!id) continue;
  const sourceBlock = text.match(/"?sources"?\s*:\s*\[([\s\S]*?)\]/);
  const sources = (sourceBlock?.[1].match(/https?:\/\/[^"'\s]+/g) ?? []).map((u) => u.replace(/[)\];,]+$/, ""));
  if (!sources.length) continue;
  entries.push({ file, id, sources: [...new Set(sources)], hasDeadFlag: /"?sourceDead"?\s*:\s*true/.test(text) });
}

const urls = [...new Set(entries.flatMap((e) => e.sources))];
console.log(`ports=${entries.length} urls=${urls.length}`);

async function probe(url) {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
      const res = await fetch(url, {
        method: "GET",
        redirect: "follow",
        signal: controller.signal,
        headers: {
          "User-Agent": "OpenPortsGames/1.0 (+https://openportsgames.com; link audit)",
          Range: "bytes=0-2048",
          Accept: "text/html,application/xhtml+xml,*/*;q=0.8",
        },
      });
      clearTimeout(timer);
      if (res.status === 429) {
        await new Promise((r) => setTimeout(r, 1500 + attempt * 2000));
        continue;
      }
      if (res.status >= 500 && attempt === 0) {
        await new Promise((r) => setTimeout(r, 800));
        continue;
      }
      return { url, status: res.status, ok: res.status < 400, finalUrl: res.url };
    } catch (error) {
      if (attempt === 0) { await new Promise((r) => setTimeout(r, 800)); continue; }
      return { url, status: 0, ok: false, error: String(error?.cause?.code ?? error?.name ?? error).slice(0, 60) };
    }
  }
  return { url, status: 429, ok: false, error: "rate limited" };
}

const results = new Map();
let cursor = 0;
let done = 0;
await Promise.all(
  Array.from({ length: CONCURRENCY }, async () => {
    while (cursor < urls.length) {
      const url = urls[cursor++];
      const result = await probe(url);
      results.set(url, result);
      if (++done % 250 === 0) console.log(`checked ${done}/${urls.length}`);
    }
  }),
);

const dead = [];
const uncertain = [];
for (const entry of entries) {
  const checked = entry.sources.map((u) => results.get(u));
  const allDead = checked.every((r) => r && !r.ok && (r.status === 404 || r.status === 410 || r.status === 451 || r.status === 0));
  const noneAlive = checked.every((r) => r && !r.ok);
  const record = { id: entry.id, file: entry.file, sources: checked, allDead, noneAlive };
  if (allDead) dead.push(record);
  else if (noneAlive) uncertain.push(record);
}

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, JSON.stringify({ generatedAt: new Date().toISOString(), urls: urls.length, dead, uncertain, results: [...results.values()] }, null, 2), "utf8");

console.log(`dead=${dead.length} uncertain=${uncertain.length} alive=${entries.length - dead.length - uncertain.length}`);
for (const d of dead.slice(0, 60)) console.log(`DEAD ${d.id} ${d.sources.map((s) => `${s.status}:${s.url}`).join(" ")}`);
for (const d of uncertain.slice(0, 40)) console.log(`WARN ${d.id} ${d.sources.map((s) => `${s.status}${s.error ? ":" + s.error : ""}:${s.url}`).join(" ")}`);

if (APPLY) {
  let marked = 0;
  for (const record of dead) {
    const filePath = path.join(DIR, record.file);
    let text = fs.readFileSync(filePath, "utf8");
    if (/"?sourceDead"?\s*:\s*true/.test(text)) continue;
    text = text.replace(/^(\s*)verified:\s*(true|false),/m, `$1verified: false,\n$1sourceDead: true,`);
    if (!/sourceDead/.test(text)) text = text.replace(/^(\s*)"?sourceVerified"?\s*:\s*true,/m, `$1"sourceVerified": true,\n$1"sourceDead": true,`);
    if (!/sourceDead/.test(text)) continue;
    fs.writeFileSync(filePath, text, "utf8");
    marked++;
  }
  console.log(`marked ${marked} entries as sourceDead`);
}
if (UNMARK) {
  let cleared = 0;
  for (const entry of entries) {
    if (!entry.hasDeadFlag) continue;
    const checked = entry.sources.map((u) => results.get(u));
    if (!checked.some((r) => r?.ok)) continue;
    const filePath = path.join(DIR, entry.file);
    const text = fs.readFileSync(filePath, "utf8").replace(/^\s*"?sourceDead"?\s*:\s*true,\r?\n/m, "");
    fs.writeFileSync(filePath, text, "utf8");
    cleared++;
  }
  console.log(`cleared ${cleared} sourceDead flags`);
}
