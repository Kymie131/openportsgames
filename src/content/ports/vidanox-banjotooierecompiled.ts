import type { Port } from "@/lib/ports/schema";

export const vidanoxBanjotooierecompiled: Port = {
  schema: "port",
  id: "vidanox-banjotooierecompiled",
  title: "Banjo-Tooie (Banjo-Tooie: Recompiled)",
  game: "Banjo-Tooie",
  developers: ["Vidanox"],
  publisher: "Rare",
  originalYear: 2000,
  portType: "recompilation",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux"],
  status: "beta",
  release: { version: "1.0.0-build", date: "2026-09-17" },
  sources: ["https://github.com/Vidanox/BanjoTooieRecompiled"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["Nintendo 64"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/Vidanox/BanjoTooieRecompiled/releases/download/v1.0.1/BanjoTooieRecompiled-windows-x64.zip",
      size: "19.7 MB",
    },
    {
      label: "Linux",
      url: "https://github.com/Vidanox/BanjoTooieRecompiled/releases/download/v1.0.1/BanjoTooieRecompiled-linux-x64.tar.gz",
      size: "10.9 MB",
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
  notes: "Banjo-Tooie: static recompilation by Vidanox for Windows, Linux. Bring your own copy of the game.",
  notesEs: "Banjo-Tooie: recompilación estática de Vidanox para Windows, Linux. Aporta tu propia copia del juego.",
};
