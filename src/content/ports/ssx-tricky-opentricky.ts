import type { Port } from "@/lib/ports/schema";

export const ssxTrickyOpentricky: Port = {
  schema: "port",
  id: "ssx-tricky-opentricky",
  title: "OpenTricky (SSX Tricky, PC)",
  game: "SSX Tricky",
  developers: ["GiZcesi"],
  publisher: "Electronic Arts",
  originalYear: 2001,
  portType: "recompilation",
  genre: "sports",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "alpha",
  release: { version: "0.1.5", date: "2026-11-02" },
  sources: ["https://github.com/GiZcesi/OpenTricky"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation 2"],
  related: ["ssx-tricky-decomp","ssx-tricky-xbox-recomp"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/GiZcesi/OpenTricky/releases/download/v0.1.5/OpenTricky-0.1.5-win64.zip",
      size: "70.2 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation_2/master/Named_Snaps/SSX%20Tricky%20(USA).png",
      alt: "SSX Tricky gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/6/6a/SSX_Tricky.jpg",
    alt: "SSX Tricky (box art)",
    credit: "Wikipedia",
  },
  summary: "SSX Tricky, also known as SSX 2 or SSX 2: Tricky, is a snowboarding video game, the second game in the SSX series published by Electronic Arts under the EA Sports BIG label and developed by EA Canada. A direct sequel to SSX, the game was originally released in 2001 for PlayStation 2, GameCube, and Xbox, and was later ported to the Game Boy Advance in 2002. SSX 3 followed in 2003.",
  summaryEs: "SSX Tricky es un videojuego de snowboarding, el segundo en la serie de juegos SSX. Es tan similar al primero que fue más conocido como un upgrade. En SSX, los jugadores eligen uno de los muchos personajes, participan en carreras o competencias de puntaje, y ganar recompensas. Las secuelas son SSX 3, SSX On Tour, y SSX Blur.",
  notes: "Unofficial PC port of SSX Tricky by static recompilation. Bring your own disc. Latest tags: v0.1.3-unstable.",
  notesEs: "Port no oficial a PC de SSX Tricky mediante recompilación estática. Aporta tu propio disco. Últimos tags: v0.1.3-unstable.",
};
