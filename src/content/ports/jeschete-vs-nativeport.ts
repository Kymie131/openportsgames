import type { Port } from "@/lib/ports/schema";

export const jescheteVsNativeport: Port = {
  schema: "port",
  id: "jeschete-vs-nativeport",
  title: "Vagrant Story (VS-NativePort)",
  game: "Vagrant Story",
  developers: ["JEschete"],
  publisher: "Square",
  originalYear: 2000,
  portType: "source-port",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "alpha",
  release: { version: "0.0.11", date: "2026-11-01" },
  sources: ["https://github.com/JEschete/VS-NativePort"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,  addedAt: "2026-10-23",
  originalSystems: ["PlayStation"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/JEschete/VS-NativePort/releases/download/0.0.11/VS-NativePort-0.0.11-win-x64.zip",
      size: "6.2 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Vagrant%20Story%20(USA).png",
      alt: "Vagrant Story gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/a/a3/Vagrantstorybox.jpg",
    alt: "Vagrant Story (box art)",
    credit: "Wikipedia",
  },
  summary: "Vagrant Story is a 2000 action role-playing game developed and published by Square for the PlayStation. The game has been re-released by Square Enix through the PlayStation Network for the PlayStation 3, PlayStation Portable and PlayStation Vita consoles. Vagrant Story was primarily developed by the team responsible for Final Fantasy Tactics, with Yasumi Matsuno serving as director, producer, designer, and writer.",
  summaryEs: "Vagrant Story es un juego JRPG desarrollado y publicado por Square Co., Ltd., para la consola de videojuegos PlayStation. El juego fue lanzado en el año 2000, y ha sido relanzado a través de la PlayStation Network para las consolas PlayStation 3 y PlayStation Portable. Se caracteriza por su fascinante argumento, la creación/modificación de armas, resolución de acertijos y el uso de Magia. Vagrant Story fue desarrollado principalmente por el equipo responsable de Final Fantasy Tactics, con Yasumi Matsuno como productor, escritor y director.",
  notes: "Vagrant Story: source port by JEschete for Windows. Bring your own copy of the game.",
  notesEs: "Vagrant Story: source port de JEschete para Windows. Aporta tu propia copia del juego.",
};
