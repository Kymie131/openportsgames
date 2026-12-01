import type { Port } from "@/lib/ports/schema";

export const gtteancumTimesplitters: Port = {
  schema: "port",
  id: "gtteancum-timesplitters",
  title: "TimeSplitters",
  game: "TimeSplitters",
  developers: ["GTTeancum"],
  publisher: "Eidos Interactive",
  originalYear: 2000,
  portType: "recompilation",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "1.0", date: "2026-10-23" },
  sources: ["https://github.com/GTTeancum/Timesplitters"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["PlayStation 2"],
  summary: "TimeSplitters is a first-person shooter video game, developed by Free Radical Design, published by Eidos Interactive, and released in 2000 as a PlayStation 2 launch title. The game's premise focuses on players controlling a variety of different characters across different time periods over a span of 100 years, seeking to resolve a personal matter involving their own foes, which brings them into contact with an alien race known as the TimeSplitters, who seek to interfere.",
  summaryEs: "TimeSplitters es un videojuego de disparos en primera persona y la primera entrega de la serie de videojuegos homónima, que salió a la venta coincidiendo con las navidades de 2000. Su modo de juego es la acción frenética y directa. Fue este videojuego el que estrenó en PlayStation 2 los disparos en primera persona.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/GTTeancum/Timesplitters/releases/download/v1.0/TimeSplitters-Recomp-v1.0-windows.zip",
      size: "23.4 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation_2/master/Named_Snaps/TimeSplitters%20(USA)%20(v1.10).png",
      alt: "TimeSplitters gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumb.wikimedia.org/wikipedia/en/thumb/6/6b/TimeSplittersLogoSeries.svg/960px-TimeSplittersLogoSeries.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    alt: "TimeSplitters (box art)",
    credit: "Wikipedia",
  },
  notes: "TimeSplitters: static recompilation by GTTeancum for Windows. Bring your own copy of the game.",
  notesEs: "TimeSplitters: recompilación estática de GTTeancum para Windows. Aporta tu propia copia del juego.",
};
