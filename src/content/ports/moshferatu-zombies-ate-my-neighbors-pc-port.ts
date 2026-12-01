import type { Port } from "@/lib/ports/schema";

export const moshferatuZombiesAteMyNeighborsPcPort: Port = {
  schema: "port",
  id: "moshferatu-zombies-ate-my-neighbors-pc-port",
  title: "Zombies Ate My Neighbors (Zombies Ate My Neighbors PC Port)",
  game: "Zombies Ate My Neighbors",
  developers: ["moshferatu"],
  publisher: "Konami",
  originalYear: 1993,
  portType: "source-port",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/moshferatu/zombies-ate-my-neighbors-pc-port"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  wip: true,
  addedAt: "2026-10-23",
  originalSystems: ["Super Nintendo"],
  summary: "Zombies Ate My Neighbors is a 1993 run and gun video game developed by LucasArts and published by Konami for the Super Nintendo Entertainment System and Sega Genesis. The player controls the protagonists Zeke and Julie in order to rescue the titular neighbors from monsters often seen in horror films. Aiding them in this task are a variety of weapons and power-ups that can be used to battle the numerous enemies in each level.",
  summaryEs: "Zombies Ate My Neighbors es un videojuego de 1993, de acción, plataformas y disparos para las consolas Mega Drive de Sega y Super NES de Nintendo. El juego fue desarrollado, distribuido y producido originalmente por LucasArts como un homenaje cómico a clásicas películas de terror de la década de 1950 hasta la década de 1980. Fue publicado por Konami. El juego fue relanzado el 29 de junio de 2021 junto con al juego Ghoul Patrol en plataformas de octava generación y PC por parte de Disney Interactive / LucasFilm Games en colaboración con DotEmu.",
  notes: "Zombies Ate My Neighbors: source port by moshferatu for Windows. Bring your own copy of the game.",
  notesEs: "Zombies Ate My Neighbors: source port de moshferatu para Windows. Aporta tu propia copia del juego.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/moshferatu/zombies-ate-my-neighbors-pc-port/releases/download/20261028/zamn-windows-x86_64.zip",
      size: "1.5 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Super_Nintendo_Entertainment_System/master/Named_Snaps/Zombies%20Ate%20My%20Neighbors%20(USA).png",
      alt: "Zombies Ate My Neighbors gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/7/75/Zombies_Ate_My_Neighbors_box.jpg",
    alt: "Zombies Ate My Neighbors (box art)",
    credit: "Wikipedia",
  },
};
