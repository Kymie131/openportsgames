import type { Port } from "@/lib/ports/schema";

export const brawmarioLibsm64Godot: Port = {
  schema: "port",
  id: "brawmario-libsm64-godot",
  title: "Super Mario 64 (libsm64-godot)",
  game: "Super Mario 64",
  developers: ["Brawmario"],
  publisher: "Nintendo",
  originalYear: 1996,
  portType: "source-port",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "2.7.2", date: "2026-04-04" },
  sources: ["https://github.com/Brawmario/libsm64-godot"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["Nintendo 64"],
  summary: "Super Mario 64 is a 1996 platform game developed and published by Nintendo for the Nintendo 64. It is the first Super Mario game to feature 3D graphics, combining traditional Super Mario gameplay, visual style, and characters in a large open world. In the game, Bowser invades Princess Peach's castle, kidnaps her, and hides the castle's Power Stars in different worlds inside magical paintings. As Mario, the player traverses levels and collects Power Stars to unlock areas of the castle, reach Bowser and rescue Peach.",
  summaryEs: "Super Mario 64 es un videojuego de plataformas desarrollado y publicado por Nintendo para la Nintendo 64. Es la primera entrega de Super Mario en mostrar gráficos 3D, que combina la mecánica tradicional de la franquicia, su estilo visual y sus personajes en un amplio mundo abierto. En la historia, Bowser invade el castillo de la Princesa Peach, la secuestra y esconde las Estrellas de Poder en diferentes mundos situados dentro de cuadros mágicos. En el papel de Mario, el jugador recorre los niveles y recoge las estrellas para desbloquear zonas, llegar hasta Bowser y rescatar a Peach.",
  notes: "Super Mario 64: source port by Brawmario for Windows. Bring your own copy of the game.",
  notesEs: "Super Mario 64: source port de Brawmario para Windows. Aporta tu propia copia del juego.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/Brawmario/libsm64-godot/releases/download/v2.8.1/libsm64-godot-demo.v2.8.1.windows.zip",
      size: "29.3 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Snaps/Super%20Mario%2064%20(USA).png",
      alt: "Super Mario 64 gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/e/e9/Super_Mario_64.png",
    alt: "Super Mario 64 (box art)",
    credit: "Wikipedia",
  },
};
