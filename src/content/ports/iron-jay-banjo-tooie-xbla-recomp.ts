import type { Port } from "@/lib/ports/schema";

export const ironJayBanjoTooieXblaRecomp: Port = {
  schema: "port",
  id: "iron-jay-banjo-tooie-xbla-recomp",
  title: "Banjo-Tooie",
  game: "Banjo-Tooie",
  developers: ["iron-jay"],
  publisher: "Rare",
  originalYear: 2000,
  portType: "recompilation",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.1.1", date: "2026-08-12" },
  sources: ["https://github.com/iron-jay/banjo_tooie_xbla_recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["Nintendo 64"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/iron-jay/banjo_tooie_xbla_recomp/releases/download/v0.1.1/Banjo-Tooie.exe",
      size: "26.5 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Snaps/Banjo-Tooie%20(USA).png",
      alt: "Banjo-Tooie gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Nintendo%20-%20Nintendo%2064/Named_Boxarts/Banjo-Tooie%20(USA).png",
    alt: "Banjo-Tooie (box art)",
    credit: "Box art",
  },
  summary: "Banjo-Tooie is a 2000 platform game developed by Rare and published by Nintendo for the Nintendo 64 console. It is the second game in the Banjo-Kazooie series and the sequel to Banjo-Kazooie. The game follows the returning protagonists Banjo and Kazooie as they attempt to stop the plans of the witch Gruntilda and two of her sisters, who intend to vaporise the inhabitants of the game's island setting.",
  summaryEs: "Banjo-Tooie es la secuela directa del juego de Nintendo 64 de 1998 llamado Banjo-Kazooie. Se publicó el 1 de noviembre de 2000 para la consola Nintendo 64. Creado por Rareware, sus personajes principales son Banjo y Kazooie del popular juego original.",
  notes: "Banjo-Tooie: static recompilation by iron-jay for Windows. Bring your own copy of the game.",
  notesEs: "Banjo-Tooie: recompilación estática de iron-jay para Windows. Aporta tu propia copia del juego.",
};
