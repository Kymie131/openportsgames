import type { Port } from "@/lib/ports/schema";

export const ghostshipAndroid: Port = {
  schema: "port",
  id: "ghostship-android",
  title: "Ghostship (Android)",
  game: "Super Mario 64",
  developers: ["izzy2lost"],
  publisher: "Nintendo",
  originalYear: 1996,
  portType: "source-port",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["android"],
  status: "beta",
  release: { version: "1.0.1", date: "2026-01-29" },
  sources: ["https://github.com/izzy2lost/Ghostship"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo 64"],
  downloads: [
    {
      label: "Android",
      url: "https://github.com/izzy2lost/Ghostship/releases/download/1.0.1/app-release.apk",
      size: "22.4 MB",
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
  summary: "Super Mario 64 is a 1996 platform game developed and published by Nintendo for the Nintendo 64. It is the first Super Mario game to feature 3D graphics, combining traditional Super Mario gameplay, visual style, and characters in a large open world. In the game, Bowser invades Princess Peach's castle, kidnaps her, and hides the castle's Power Stars in different worlds inside magical paintings. As Mario, the player traverses levels and collects Power Stars to unlock areas of the castle, reach Bowser and rescue Peach.",
  summaryEs: "Super Mario 64 es un videojuego de plataformas desarrollado y publicado por Nintendo para la Nintendo 64. Es la primera entrega de Super Mario en mostrar gráficos 3D, que combina la mecánica tradicional de la franquicia, su estilo visual y sus personajes en un amplio mundo abierto. En la historia, Bowser invade el castillo de la Princesa Peach, la secuestra y esconde las Estrellas de Poder en diferentes mundos situados dentro de cuadros mágicos. En el papel de Mario, el jugador recorre los niveles y recoge las estrellas para desbloquear zonas, llegar hasta Bowser y rescatar a Peach.",
  notes: "Super Mario 64 (Nintendo, 1996) for Android (source port). Latest release: 1.0.1. Needs your own copy of the game (Ghostship folder).",
  notesEs: "Super Mario 64 (Nintendo, 1996) para Android (port de código). Última release: 1.0.1. Necesita tu propia copia del juego.",
};
