import type { Port } from "@/lib/ports/schema";

export const yunophiliaBlackknightrecomp: Port = {
  schema: "port",
  id: "yunophilia-blackknightrecomp",
  title: "Sonic and the Black Knight",
  game: "Sonic and the Black Knight",
  developers: ["yunophilia"],
  publisher: "Unknown",
  originalYear: 2009,
  portType: "recompilation",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "1.0.1", date: "2026-10-23" },
  sources: ["https://github.com/yunophilia/BlackKnightRecomp"],
  license: { spdx: "GPL-2.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["Wii"],
  summary: "Sonic and the Black Knight is a 2009 platform game developed by Sonic Team and published by Sega for the Wii. A spin-off of the Sonic the Hedgehog series, it is the first and only Sonic video game in the franchise to not include the franchise's main antagonist, Dr.",
  summaryEs: "Sonic y el Caballero Negro es un videojuego de la serie Sonic the Hedgehog, sacado exclusivamente para la consola Wii como segunda entrada en las series de Sonic Storybook , a raíz de Sonic y los Anillos Secretos. El juego está dirigido por Tetsu Katano, quien fue el líder de programación de los títulos Sonic Adventure y Sonic Heroes.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/yunophilia/BlackKnightRecomp/releases/download/v1.0.1/BlackKnightRecomp-v1.0.1-windows-x64.zip",
      size: "56.3 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Wii/master/Named_Snaps/Sonic%20and%20the%20Black%20Knight%20(USA)%20(En%2CJa%2CFr%2CDe%2CEs%2CIt).png",
      alt: "Sonic and the Black Knight gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Nintendo%20-%20Wii/Named_Boxarts/Sonic%20and%20the%20Black%20Knight%20(USA).png",
    alt: "Sonic and the Black Knight (box art)",
    credit: "libretro",
  },
  notes: "Sonic and the Black Knight: static recompilation by yunophilia for Windows. Bring your own copy of the game.",
  notesEs: "Sonic and the Black Knight: recompilación estática de yunophilia para Windows. Aporta tu propia copia del juego.",
};
