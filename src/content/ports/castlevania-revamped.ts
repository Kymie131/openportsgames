import type { Port } from "@/lib/ports/schema";

export const castlevaniaRevamped: Port = {
  schema: "port",
  id: "castlevania-revamped",
  title: "Castlevania ReVamped",
  game: "Castlevania",
  developers: ["eboody"],
  publisher: "Konami",
  originalYear: 1986,
  portType: "reimplementation",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["android"],
  status: "beta",
  release: { version: "0.1.16-verified-touch-gamepad", date: "2026-07-09" },
  sources: ["https://github.com/eboody/Castlevania-ReVamped-Open-Source-Edition"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  originalSystems: ["Nintendo Entertainment System"],
  summary: "Castlevania, also informally referred to as Castlevania 64, is a 1999 action-adventure game developed and published by Konami for the Nintendo 64. An expanded version of the game, Castlevania: Legacy of Darkness, was released later in the same year.",
  summaryEs: "Castlevania, conocido como Castlevania 64, es un videojuego de 1999 publicado para Nintendo 64. Es el primer videojuego 3D de la serie Castlevania, y el primero que salió en el Nintendo 64. Fue desarrollado por KCEK.",
  notes:
    "Android reimplementation of the original Castlevania, distributed as an open-source build. It uses the game's original assets from your own copy.",
  notesEs:
    "Reimplementación para Android del Castlevania original, distribuida como build de código abierto. Usa los recursos del juego original de tu propia copia.",
  downloads: [
    {
      label: "Android",
      url: "https://github.com/eboody/Castlevania-ReVamped-Open-Source-Edition/releases/download/v0.1.16-verified-touch-gamepad/castlevania_revamped.v0.1.16-verified-touch-gamepad.apk",
      size: "547.3 MB",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_Entertainment_System/master/Named_Boxarts/Castlevania%20(Europe)%20(Virtual%20Console).png",
    alt: "Castlevania (box art)",
    credit: "Box art",
  },
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_Entertainment_System/master/Named_Snaps/Castlevania%20(Europe)%20(Virtual%20Console).png",
      alt: "Castlevania (screenshot)",
      credit: "Libretro",
    },
  ],
};
