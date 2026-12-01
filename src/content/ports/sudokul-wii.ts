import type { Port } from "@/lib/ports/schema";

export const sudokulWii: Port = {
  schema: "port",
  id: "sudokul-wii",
  title: "SuDokuL (Wii)",
  game: "SuDokuL",
  developers: ["Mode8fx"],
  publisher: "Mode8fx",
  originalYear: 2026,
  portType: "source-port",
  genre: "puzzle",
  openSource: true,
  originalGameLicense: "proprietary",
  category: "homebrew",
  platforms: ["wii"],
  status: "beta",
  release: { version: "1.5", date: "2026-05-10" },
  sources: ["https://github.com/Mode8fx/SuDokuL"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Wii"],
  summary: "SuDokuL (Wii) is a 2026 homebrew puzzle game for the Wii, developed by Mode8fx.",
  summaryEs: "SuDokuL (Wii) es un juego de puzles homebrew de 2026 para Wii, desarrollado por Mode8fx.",  downloads: [
    {
      label: "Android",
      url: "https://github.com/Mode8fx/SuDokuL/releases/download/v1.5/SuDokuL-v1.5-android.apk",
      size: "11.1 MB",
    },
    {
      label: "Wii",
      url: "https://github.com/Mode8fx/SuDokuL/releases/download/v1.5/SuDokuL-v1.5-psp.zip",
      size: "3.0 MB",
    },
    {
      label: "Wii",
      url: "https://github.com/Mode8fx/SuDokuL/releases/download/v1.5/SuDokuL-v1.5-3ds-cia.zip",
      size: "2.6 MB",
    },
    {
      label: "Wii",
      url: "https://github.com/Mode8fx/SuDokuL/releases/download/v1.5/SuDokuL-v1.5-gamecube.zip",
      size: "2.4 MB",
    },
    {
      label: "Wii",
      url: "https://github.com/Mode8fx/SuDokuL/releases/download/v1.5/SuDokuL-v1.5-3ds.zip",
      size: "2.1 MB",
    },
    {
      label: "Linux",
      url: "https://github.com/Mode8fx/SuDokuL/releases/download/v1.5/SuDokuL-v1.5-linux.zip",
      size: "1.3 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/Mode8fx/SuDokuL/HEAD/screenshots/screenshot-1920-1080_1.png",
      alt: "SuDokuL port screenshot",
      credit: "Mode8fx/SuDokuL",
    },
    {
      src: "https://raw.githubusercontent.com/Mode8fx/SuDokuL/HEAD/screenshots/screenshot-240-240-sdl1_1.png",
      alt: "SuDokuL port screenshot",
      credit: "Mode8fx/SuDokuL",
    },
  ],
  cover: {
    src: "https://openportsgames.com/covers/generated/sudokul.svg",
    alt: "SuDokuL (generated cover)",
    credit: "OpenPortsGames",
  },
  notes: "SuDokuL (Homebrew, 2026) running on Wii through source port. Latest release: v1.5. You need your own copy of the game.",
  notesEs: "SuDokuL (Homebrew, 2026) en Wii mediante port de código. Última release: v1.5. Necesitas tu propia copia del juego.",
};
