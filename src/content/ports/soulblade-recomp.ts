import type { Port } from "@/lib/ports/schema";

export const soulbladeRecomp: Port = {
  schema: "port",
  id: "soulblade-recomp",
  title: "SoulBlade Recompiled",
  game: "SoulBlade",
  developers: ["PortsDR"],
  publisher: "Namco",
  originalYear: 1996,
  portType: "recompilation",
  genre: "fighting",
  openSource: false,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: null, date: null },
  sources: ["https://github.com/fabioap-cpu/SoulBlade_Recomp"],
  license: { spdx: "NOASSERTION", note: "no public repository or license" },
  verified: false,

  sourceDead: true,
  sourceVerified: true,
  originalSystems: ["PlayStation"],
  summary: "&quot;Soul Blade&quot; is a 2D platform action game with classic hand-drawn 2D animations that provide a smooth and immersive visual experience. The combat system is built around the &quot;swordplay&quot; mechanism, delivering intense and exhilarating battles.",
  summaryEs: "SoulBlade es un videojuego de lucha publicado por IndieArk.",
  notes: "Tracked by PortsDR. No public repo is linked yet, and you supply the game files.",
  notesEs: "Seguido por PortsDR. Todavía no hay repo público, y tú aportas los archivos del juego.",
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Boxarts/Soul%20Blade%20(USA).png",
    alt: "SoulBlade (cover)",
    credit: "Box art",
  },
};
