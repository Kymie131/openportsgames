import type { Port } from "@/lib/ports/schema";

export const darkSoulsUnhollowed: Port = {
  schema: "port",
  id: "dark-souls-unhollowed",
  title: "Dark Souls (Unhollowed)",
  game: "Dark Souls",
  developers: ["timboat"],
  publisher: "Bandai Namco Games",
  originalYear: 2011,
  portType: "recompilation",
  genre: "rpg",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["macos"],
  status: "beta",
  release: { version: "0.1.0", date: "2026-12-01" },
  sources: ["https://github.com/timboat/dark-souls-ps3-recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-08",
  originalSystems: ["PlayStation 3"],
  summary:
    "Dark Souls is a 2011 role-playing video game published by Bandai Namco Games for PlayStation 3.",
  summaryEs: "Dark Souls es un videojuego de rol de 2011 publicado por Bandai Namco Games para PlayStation 3.",
  notes: "Fan-made recompilation of Dark Souls. Requires your own copy of the game.",
  notesEs: "Proyecto amateur: recompilación de Dark Souls. Requiere tu propia copia del juego.",
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation_3/master/Named_Boxarts/Dark%20Souls%20(Japan).png",
    alt: "Dark Souls (box art)",
    credit: "libretro",
  },
};
