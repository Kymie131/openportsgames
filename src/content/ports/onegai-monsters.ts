import type { Port } from "@/lib/ports/schema";

export const OnegaiMonsters: Port = {
  schema: "port",
  id: "onegai-monsters",
  title: "Onegai Monsters",
  game: "Onegai Monsters",
  developers: ["Ryan-Myers"],
  publisher: "Bottom Up",
  originalYear: 1999,
  portType: "decompilation",
  genre: "rpg",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/Ryan-Myers/onegaimonsters"],
  license: { spdx: "NOASSERTION" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo 64"],
  summary: "Onegai Monsters is a 1999 monster-raising role-playing game developed and published by Bottom Up for the Nintendo 64 in Japan.",
  summaryEs: "Onegai Monsters es un videojuego de rol y crianza de monstruos de 1999 desarrollado y publicado por Bottom Up para Nintendo 64 en Japón.",
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Snaps/Onegai%20Monsters%20(Japan).png",
      alt: "Onegai Monsters gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://openportsgames.com/covers/generated/onegai-monsters.svg",
    alt: "Onegai Monsters (generated cover)",
    credit: "OpenPortsGames",
  },
  notes: "Decompilation of Onegai Monsters (Other).",
  notesEs: "Decompilación de Onegai Monsters (Other).",
};
