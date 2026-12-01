import type { Port } from "@/lib/ports/schema";

export const undeadNeighborEatersAndroidNativePort: Port = {
  schema: "port",
  id: "undead-neighbor-eaters-android-native-port",
  title: "Undead Neighbor Eaters — Android Native Port",
  game: "Zombies Ate My Neighbors",
  developers: ["sirdankz"],
  publisher: "Konami",
  originalYear: 1993,
  portType: "source-port",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "open",
  platforms: ["android"],
  status: "beta",
  release: { version: null, date: null },
  sources: ["https://github.com/sirdankz/Undead-Neighbor-Eaters-Droid"],
  license: { spdx: "NOASSERTION", note: "license not declared in the repository" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Super Nintendo"],
  downloads: [
    {
      label: "Android",
      url: "https://github.com/sirdankz/Undead-Neighbor-Eaters-Droid/releases/download/DROID/UndeadNeighborEatersV2.apk",
      size: "1.3 MB",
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
  summary: "Zombies Ate My Neighbors is a 1993 run and gun video game developed by LucasArts and published by Konami for the Super Nintendo Entertainment System and Sega Genesis. The player controls the protagonists Zeke and Julie in order to rescue the titular neighbors from monsters often seen in horror films. Aiding them in this task are a variety of weapons and power-ups that can be used to battle the numerous enemies in each level.",
  summaryEs: "Zombies Ate My Neighbors es un videojuego de 1993, de acción, plataformas y disparos para las consolas Mega Drive de Sega y Super NES de Nintendo. El juego fue desarrollado, distribuido y producido originalmente por LucasArts como un homenaje cómico a clásicas películas de terror de la década de 1950 hasta la década de 1980. Fue publicado por Konami. El juego fue relanzado el 29 de junio de 2021 junto con al juego Ghoul Patrol en plataformas de octava generación y PC por parte de Disney Interactive / LucasFilm Games en colaboración con DotEmu.",
  notes: "Zombies Ate My Neighbors (Konami, 1993) for Android (source port). Latest release: DROID. Needs your own copy of the game.",
  notesEs: "Zombies Ate My Neighbors (Konami, 1993) para Android (port de código). Última release: DROID. Necesita tu propia copia del juego.",
};
