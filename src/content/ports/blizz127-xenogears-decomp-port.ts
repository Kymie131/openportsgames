import type { Port } from "@/lib/ports/schema";

export const blizz127XenogearsDecompPort: Port = {
  schema: "port",
  id: "blizz127-xenogears-decomp-port",
  title: "Xenogears (xenogears-decomp-port)",
  game: "Xenogears",
  developers: ["Blizz127"],
  publisher: "Square",
  originalYear: 1998,
  portType: "source-port",
  genre: "rpg",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.5.0-r5", date: "2026-09-30" },
  sources: ["https://github.com/Blizz127/xenogears-decomp-port"],
  license: { spdx: "NOASSERTION" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["PlayStation"],
  downloads: [
    {
      label: "Linux",
      url: "https://github.com/Blizz127/xenogears-decomp-port/releases/download/v0.5.0-r5/xenogears-port-linux-x86_64-r5-e1625759.tar.gz",
      size: "5.7 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Xenogears%20(USA).png",
      alt: "Xenogears gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Sony%20-%20PlayStation/Named_Boxarts/Xenogears%20(USA).png",
    alt: "Xenogears (box art)",
    credit: "Box art",
  },
  summary: "Xenogears is a 1998 role-playing video game developed and published by Square for the PlayStation. It is the debut entry in the larger Xeno franchise. The gameplay of Xenogears revolves around navigating 3D environments both on-foot and using humanoid mecha dubbed \"Gears\". Combat is governed by a version of the \"Active Time Battle\" system. The story follows protagonist Fei Fong Wong and several others as they journey across the world to overthrow the all-powerful rule of Solaris and uncover mysteries concerning their world.",
  summaryEs: "Xenogears es un videojuego de ciencia ficción de rol desarrollado y publicado por Square para la PlayStation de Sony. Fue lanzado el 11 de febrero de 1998 en Japón y el 20 de octubre de 1998 en EE. UU. El juego nunca fue lanzado en territorios PAL. Fue reeditado por SQUARE ENIX como un título Greatest Hits en 2003, y en la PlayStation Network el 25 de junio de 2008 en Japón y el 22 de febrero de 2011 en EE. UU.",
  notes: "Xenogears: source port by Blizz127 for Windows. Bring your own copy of the game.",
  notesEs: "Xenogears: source port de Blizz127 para Windows. Aporta tu propia copia del juego.",
};
