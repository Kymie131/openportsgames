import type { Port } from "@/lib/ports/schema";

export const SuperMarioLand3WarioLand: Port = {
  schema: "port",
  id: "super-mario-land-3-wario-land",
  title: "Super Mario Land 3: Wario Land",
  game: "Super Mario Land 3: Wario Land",
  developers: ["omegakatana92"],
  publisher: "Unknown",
  originalYear: 2000,
  portType: "recompilation",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/omegakatana92/Super-Mario-Land-3-Wario-Land-Recomp-"],
  license: { spdx: "NOASSERTION" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Game Boy"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/omegakatana92/Super-Mario-Land-3-Wario-Land-Recomp-/releases/download/recomp/Super.Mario.Land.3.Wario.Land.1.2.zip",
      size: "23.7 MB",
    },
    {
      label: "Windows",
      url: "https://github.com/omegakatana92/Super-Mario-Land-3-Wario-Land-Recomp-/releases/download/recomp/Super.Mario.Land.3.-.Wario.Land.USA.zip",
      size: "22.9 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Game_Boy/master/Named_Snaps/Wario%20Land%20-%20Super%20Mario%20Land%203%20(World).png",
      alt: "Super Mario Land 3: Wario Land gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/b/b8/Wario_Land_Super_Mario_Land_3_cover.png",
    alt: "Super Mario Land 3: Wario Land (box art)",
    credit: "Wikipedia",
  },
  summary: "Super Mario Land is a 1989 platform game developed and published by Nintendo for the Game Boy, as one of four launch titles for the console. It was first released in Japan in April 1989, followed by North America in August of that year, and Europe and Australia in 1990. It is the first handheld entry in the Super Mario series, as well as the first mainline title not designed by series creator Shigeru Miyamoto. Modeled after the original Super Mario Bros.",
  summaryEs: "Wario es un personaje ficticio de los videojuegos de Nintendo que originalmente fue diseñado como archirrival de Mario. Apareció por primera vez en Super Mario Land 2: 6 Golden Coins (1992), como el principal antagonista y jefe final. Su nombre es una mezcla del nombre de Mario y la palabra japonesa warui, que significa \"malo\". Wario fue diseñado por Hiroji Kiyotake, y fue interpretado por Charles Martinet desde 1993 hasta 2023.",
  notes:
    "A fan-made recompilation of Super Mario Land 3: Wario Land for modern systems. Requires the user to provide their own legally obtained ROM. No copyrighted ROM or Nintendo assets are included. Supports fullscreen with Alt+Enter. Nintendo retains all rights. Switch 2 support may be considered where possible.",
  notesEs:
    "Recompilación hecha por fans de Super Mario Land 3: Wario Land para sistemas modernos. Requiere que el usuario aporte su propia ROM obtenida legalmente. No incluye ROM ni recursos de Nintendo.",
};
