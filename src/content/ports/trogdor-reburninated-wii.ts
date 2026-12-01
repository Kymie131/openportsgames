import type { Port } from "@/lib/ports/schema";

export const trogdorReburninatedWii: Port = {
  schema: "port",
  id: "trogdor-reburninated-wii",
  title: "Trogdor Reburninated (Wii)",
  game: "Trogdor",
  developers: ["Mode8fx"],
  publisher: "Mode8fx",
  originalYear: 2026,
  portType: "source-port",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  category: "homebrew",
  platforms: ["wii"],
  status: "beta",
  release: { version: "2.4", date: "2026-05-17" },
  sources: ["https://github.com/Mode8fx/Trogdor-Reburninated"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Wii"],
  summary: "Trogdor Reburninated (Wii) is a 2026 homebrew action-adventure game for the Wii, developed by Mode8fx.",
  summaryEs: "Trogdor Reburninated (Wii) es un juego de acción y aventura homebrew de 2026 para Wii, desarrollado por Mode8fx.",  downloads: [
    {
      label: "Android",
      url: "https://github.com/Mode8fx/Trogdor-Reburninated/releases/download/v2.4/Trogdor-Reburninated-v2.4-android.apk",
      size: "16.1 MB",
    },
    {
      label: "Wii",
      url: "https://github.com/Mode8fx/Trogdor-Reburninated/releases/download/v2.4/Trogdor-Reburninated-v2.4-psp.zip",
      size: "10.1 MB",
    },
    {
      label: "Linux",
      url: "https://github.com/Mode8fx/Trogdor-Reburninated/releases/download/v2.4/Trogdor-Reburninated-v2.4-linux.zip",
      size: "7.7 MB",
    },
    {
      label: "Wii",
      url: "https://github.com/Mode8fx/Trogdor-Reburninated/releases/download/v2.4/Trogdor-Reburninated-v2.4-gamecube.zip",
      size: "6.7 MB",
    },
    {
      label: "Wii",
      url: "https://github.com/Mode8fx/Trogdor-Reburninated/releases/download/v2.4/Trogdor-Reburninated-v2.4-3ds-cia.zip",
      size: "6.2 MB",
    },
    {
      label: "Wii",
      url: "https://github.com/Mode8fx/Trogdor-Reburninated/releases/download/v2.4/Trogdor-Reburninated-v2.4-3ds.zip",
      size: "5.8 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/Mode8fx/Trogdor-Reburninated/HEAD/screenshots/gameplay_v1.0.png",
      alt: "Trogdor port screenshot",
      credit: "Mode8fx/Trogdor-Reburninated",
    },
    {
      src: "https://raw.githubusercontent.com/Mode8fx/Trogdor-Reburninated/HEAD/screenshots/gameplay_v1.0_3ds.png",
      alt: "Trogdor port screenshot",
      credit: "Mode8fx/Trogdor-Reburninated",
    },
  ],
  cover: {
    src: "https://openportsgames.com/covers/generated/trogdor.svg",
    alt: "Trogdor (generated cover)",
    credit: "OpenPortsGames",
  },
  notes: "Trogdor (Homestar Runner, 2026) running on Wii through source port. Latest release: v2.4. You need your own copy of the game.",
  notesEs: "Trogdor (Homestar Runner, 2026) en Wii mediante port de código. Última release: v2.4. Necesitas tu propia copia del juego.",
};
