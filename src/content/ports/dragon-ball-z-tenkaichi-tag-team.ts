import type { Port } from "@/lib/ports/schema";

export const dragonBallZTenkaichiTagTeam: Port = {
  schema: "port",
  id: "dragon-ball-z-tenkaichi-tag-team",
  title: "Tenkawa (Dragon Ball Z: Tenkaichi Tag Team)",
  game: "Dragon Ball Z: Tenkaichi Tag Team",
  developers: ["TeamGDB"],
  publisher: "Bandai Namco",
  originalYear: 2010,
  portType: "recompilation",
  genre: "fighting",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows","linux","macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/TeamGDB/Tenkawa"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation Portable"],
  summary: "Dragon Ball Z: Budokai Tenkaichi, released in Japan as Dragon Ball Z: Sparking! , is a series of fighting games developed by Spike based on the Dragon Ball franchise by Akira Toriyama. The series was published by Namco Bandai Games in Japan and Europe, and by Atari in North America and Australia until 2008. Since the third game, Bandai Namco has handled Dragon Ball game publishing in all regions, effectively ending Atari's involvement.",
  summaryEs: "Dragon Ball Z: Tenkaichi Tag Team es un videojuego de lucha publicado por Bandai Namco Entertainment en 2010.",
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation_Portable/master/Named_Snaps/Dragon%20Ball%20Z%20-%20Tenkaichi%20Tag%20Team%20(USA)%20(En%2CFr%2CEs).png",
      alt: "Dragon Ball Z: Tenkaichi Tag Team gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://openportsgames.com/covers/generated/dragon-ball-z-tenkaichi-tag-team.svg",
    alt: "Dragon Ball Z: Tenkaichi Tag Team (generated cover)",
    credit: "OpenPortsGames",
  },
  notes: "Tenkawa: native port of the PSP game Dragon Ball Z: Tenkaichi Tag Team by static recompilation, translating its PSP code ahead of time to C++ and running it on a reimplementation of the PSP system software. Not an emulator and not playable yet.",
  notesEs: "Tenkawa: port nativo del juego de PSP Dragon Ball Z: Tenkaichi Tag Team mediante recompilación estática, traduciendo su código de PSP a C++ por adelantado y ejecutándolo sobre una reimplementación del sistema de la PSP. No es un emulador y todavía no es jugable.",
};
