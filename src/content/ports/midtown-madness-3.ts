import type { Port } from "@/lib/ports/schema";

export const midtownMadness3: Port = {
  schema: "port",
  id: "midtown-madness-3",
  title: "Midtown Madness 3 (PC Native)",
  game: "Midtown Madness 3",
  developers: ["lakshya16157"],
  publisher: "Microsoft Game Studios",
  originalYear: 2003,
  portType: "recompilation",
  genre: "racing",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "2.6.3", date: "2026-11-11" },
  sources: ["https://github.com/lakshya16157/midtown-madness-3-PC-Native"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Xbox"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/lakshya16157/midtown-madness-3-PC-Native/releases/download/v2.6.3/MM3-Setup.exe",
      size: "64.3 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Microsoft_-_Xbox/master/Named_Snaps/Midtown%20Madness%203%20(USA).png",
      alt: "Midtown Madness 3 gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/4/47/Midtown_Madness_3_Coverart.png",
    alt: "Midtown Madness 3 (box art)",
    credit: "Wikipedia",
  },
  summary: "Midtown Madness 3 is a 2003 racing video game developed by Digital Illusions CE and published by Microsoft Game Studios for the Xbox. It is the third and currently to date, final game in the Midtown Madness series. A version for mobile phones, developed by BeTomorrow and published by In-Fusio, was released in 2004. This marked a change from the developer of the first two games, Angel Studios, which had moved on to work on the Midnight Club series.",
  summaryEs: "Midtown Madness 3 es un videojuego para Xbox, publicado en 2003. Es parte de la serie de videojuegos Midtown Madness. Por primera vez en la serie, el juego fue exclusivo de Xbox, con una versión de Windows rumoreada para un lanzamiento posterior, pero fue desechada en última instancia.",
  notes: "Midtown Madness 3 (Xbox, 2003) running on Windows 10/11 x64 by static recompilation with Direct3D 11, keyboard controls, widescreen, custom cars and gameplay fixes. Build from your own game disc. Latest release: v1.0.",
  notesEs: "Midtown Madness 3 (Xbox, 2003) en Windows 10/11 x64 mediante recompilación estática con Direct3D 11, controles de teclado, widescreen, coches personalizados y arreglos de jugabilidad. Se instala desde tu propio disco del juego. Última release: v1.0.",
};
