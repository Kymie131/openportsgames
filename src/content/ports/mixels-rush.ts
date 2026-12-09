import type { Port } from "@/lib/ports/schema";

export const MixelsRush: Port = {
  schema: "port",
  id: "mixels-rush",
  title: "Mixels Rush",
  game: "Mixels Rush",
  developers: ["Nugetinc"],
  publisher: "Cartoon Network Studios",
  originalYear: 2015,
  portType: "decompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/Nugetinc/MixelsRushDecompilation"],
  license: { spdx: "NOASSERTION" },
  verified: false,

  sourceDead: true,
  sourceVerified: true,
  originalSystems: ["Unknown"],
  summary: "Mixels Rush is a action-adventure game published by Cartoon Network Studios in 2015.",
  summaryEs: "Mixels Rush es un videojuego de acción y aventura publicado por Cartoon Network Studios en 2015.",
  cover: {
    src: "https://openportsgames.com/covers/generated/mixels-rush.svg",
    alt: "Mixels Rush (generated cover)",
    credit: "OpenPortsGames",
  },
  notes: "experimental decomp of Mixels Rush by lego.",
  notesEs: "Decompilación experimental de Mixels Rush de Lego.",
};
