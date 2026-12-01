import type { Port } from "@/lib/ports/schema";

export const SerialExperimentsLain: Port = {
  schema: "port",
  id: "serial-experiments-lain",
  title: "Serial Experiments Lain",
  game: "Serial Experiments Lain",
  developers: ["Y0oshi"],
  publisher: "Unknown",
  originalYear: 1998,
  portType: "decompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: "0.2.0", date: "2026-10-01" },
  sources: ["https://github.com/Y0oshi/lain-psx-decompiled"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation"],
  summary: "The Serial Experiments Lain video game, based on the anime of the same name, was released for PlayStation exclusively in Japan on November 26, 1998, by Pioneer LDC. It is largely dialogue-centric, differing from traditional video game gameplay structures. Throughout the game, the player, in the role of a therapist, unlocks pieces of information and multimedia with the assistance of the source material's protagonist, Lain Iwakura, to explore her mental state. This material includes Lain's therapy sessions, her diary, notes from her therapist, and video segments.",
  summaryEs: "Serial Experiments Lain es un videojuego lanzado exclusivamente en Japón para la consola PlayStation de Sony en el 26 de noviembre de 1998, dos meses después del último episodio del anime homónimo. Fue diseñado por Chiaki J. Konaka y Yasuyuki Ueda, y se convirtió en un \"simulador de red\" en el que el jugador navega para explorar la historia de Lain. MediaWorks publicó el mismo mes una guía del juego llamada Serial Experiments Lain Official Guide (ISBN 4-07-310083-1). El juego no fue clasificado en un género en particular y está completamente en japonés.",
  downloads: [
    {
      label: "Linux",
      url: "https://github.com/Y0oshi/lain-psx-decompiled/releases/download/v0.2.0/Lain-linux-x86_64.tar.gz",
      size: "3.5 MB",
    },
    {
      label: "Windows",
      url: "https://github.com/Y0oshi/lain-psx-decompiled/releases/download/v0.2.0/Lain-windows.zip",
      size: "3.5 MB",
    },
    {
      label: "macOS",
      url: "https://github.com/Y0oshi/lain-psx-decompiled/releases/download/v0.2.0/Lain-macos.zip",
      size: "1.7 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Serial%20Experiments%20Lain%20(Japan)%20(Disc%201).png",
      alt: "Serial Experiments Lain gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Sony%20-%20PlayStation/Named_Boxarts/Serial%20Experiments%20Lain%20(Japan).png",
    alt: "Serial Experiments Lain (box art)",
    credit: "libretro",
  },
  notes:
    "Decompilation of Serial Experiments Lain (PlayStation) and a native Windows, macOS and Linux client.",
  notesEs:
    "Decompilación de Serial Experiments Lain (PlayStation) y cliente nativo para Windows, macOS y Linux.",
};
