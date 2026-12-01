import type { Port } from "@/lib/ports/schema";

export const dw2003DualScreen: Port = {
  schema: "port",
  id: "dw-2003-dual-screen",
  title: "DW 2003 (Dual Screen)",
  game: "Digimon World 3",
  developers: ["rsigristc"],
  publisher: "Bandai",
  originalYear: 2002,
  portType: "source-port",
  genre: "rpg",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["android"],
  status: "beta",
  release: { version: "1.4.0", date: "2026-09-11" },
  sources: ["https://github.com/rsigristc/DW3-DS-Android"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation"],
  downloads: [
    {
      label: "Android",
      url: "https://github.com/rsigristc/DW3-DS-Android/releases/download/v1.4.0/DW2003-Dual-Screen-v1.4.0.apk",
      size: "4.2 MB",
    },
    {
      label: "Android",
      url: "https://github.com/rsigristc/DW3-DS-Android/releases/download/v1.4.0/DW2003-Pocket-Companion-v1.4.0.apk",
      size: "2.8 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Digimon%20World%203%20(USA).png",
      alt: "Digimon World 3 gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/4/43/Digimonworld3boxart.jpg",
    alt: "Digimon World 3 (box art)",
    credit: "Wikipedia",
  },
  summary: "Digimon World 3 , also known as Digimon World 2003 in Europe and Australia, is a role-playing video game for the PlayStation developed by BEC and Boom Corp, and published by Bandai. It is the third installment in the Digimon World series and it was first released in June 2002 in North America and then in July 2002 in Japan and November 2002 in Europe. The game tells the story of Junior, who begins playing an MMORPG called \"Digimon Online\" with his friends, but when terrorists attack, Junior and the other players are trapped within the game and must find a way out using his Digimon partners.",
  summaryEs: "Digimon World 3 es el tercer videojuego lanzado por Bandai para continuar la saga DW.",
  notes: "Digimon World 3 (Bandai, 2002) for Android (source port). Latest release: v1.4.0. Needs your own copy of the game.",
  notesEs: "Digimon World 3 (Bandai, 2002) para Android (port de código). Última release: v1.4.0. Necesita tu propia copia del juego.",
};
