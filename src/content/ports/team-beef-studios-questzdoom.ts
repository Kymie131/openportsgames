import type { Port } from "@/lib/ports/schema";

export const teamBeefStudiosQuestzdoom: Port = {
  schema: "port",
  id: "team-beef-studios-questzdoom",
  title: "Doom (QuestZDoom)",
  game: "Doom",
  developers: ["Team-Beef-Studios"],
  publisher: "id Software",
  originalYear: 1993,
  portType: "source-port",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "1.6.2", date: "2026-09-30" },
  sources: ["https://github.com/Team-Beef-Studios/QuestZDoom"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["PlayStation"],
  summary: "Doom is a 1993 first-person shooter game developed and published by id Software for MS-DOS. It is the first installment in the Doom franchise. The player assumes the role of a space marine, later unofficially referred to as Doomguy, fighting through hordes of undead humans and invading demons. The game begins on the moons of Mars and finishes in hell, with the player traversing each level to find its exit or defeat its final boss. It is an early example of 3D graphics in video games, and has enemies and objects as 2D images, a technique sometimes referred to as 2.5D graphics.",
  summaryEs: "Doom es un videojuego de disparos en primera persona desarrollado y publicado por id Software. Lanzado el 10 de diciembre de 1993 para DOS, es la primera entrega de la franquicia Doom. El jugador asume el papel de un marine espacial, más tarde conocido extraoficialmente como Doomguy, que lucha contra hordas de humanos no muertos y demonios invasores. El juego comienza en las lunas de Marte y termina en el infierno, y el jugador atraviesa cada nivel para encontrar la salida o derrotar a su jefe final.",
  notes: "Doom: source port by Team-Beef-Studios for Windows. Bring your own copy of the game.",
  notesEs: "Doom: source port de Team-Beef-Studios para Windows. Aporta tu propia copia del juego.",
  downloads: [
    {
      label: "Android",
      url: "https://github.com/Team-Beef-Studios/QuestZDoom/releases/download/1.6.2/questzdoom_launcher_106.apk",
      size: "55.4 MB",
    },
    {
      label: "Android",
      url: "https://github.com/Team-Beef-Studios/QuestZDoom/releases/download/1.6.2/questzdoom-1.6.2.apk",
      size: "32.1 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Doom%20(USA).png",
      alt: "Doom gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/5/57/Doom_cover_art.jpg",
    alt: "Doom (box art)",
    credit: "Wikipedia",
  },
};
