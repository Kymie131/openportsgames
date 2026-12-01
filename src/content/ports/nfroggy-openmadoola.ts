import type { Port } from "@/lib/ports/schema";

export const nfroggyOpenmadoola: Port = {
  schema: "port",
  id: "nfroggy-openmadoola",
  title: "The Wing of Madoola",
  game: "The Wing of Madoola",
  developers: ["nfroggy"],
  publisher: "Sunsoft",
  originalYear: 1986,
  portType: "reimplementation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "1.26", date: "2026-01-11" },
  sources: ["https://github.com/nfroggy/openmadoola"],
  license: { spdx: "GPL-2.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["Nintendo Entertainment System"],
  summary: "The Wing of Madoola is a platform video game developed and published by Sunsoft. It was published in 1986 for the Family Computer. The game stars Lucia, a magic-wielding warrior of the Rameru clan. Darutos, a descendant of the Rameru line, found the Wing of Madoola statue and used it to build a demonic fortress and summon demons to conquer the world. Lucia must retrieve the statue and stop Darutos. Throughout the journey, the player explores and search for items and power-ups to increase Lucia's attributes, while fighting enemies and defeating bosses.",
  summaryEs: "The Wing of Madoola es un videojuego de acción y aventura publicado por Sunsoft en 1986.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/nfroggy/openmadoola/releases/download/v1.26/openmadoola-1.26-windows-amd64.zip",
      size: "1.2 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_Entertainment_System/master/Named_Snaps/The%20Wing%20of%20Madoola%20(USA).png",
      alt: "The Wing of Madoola gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Nintendo%20-%20Nintendo%20Entertainment%20System/Named_Boxarts/The%20Wing%20of%20Madoola%20(USA).png",
    alt: "The Wing of Madoola (box art)",
    credit: "libretro",
  },
  notes: "The Wing of Madoola: engine remake by nfroggy for Windows. Bring your own copy of the game.",
  notesEs: "The Wing of Madoola: recreación de motor de nfroggy para Windows. Aporta tu propia copia del juego.",
};
