import type { Port } from "@/lib/ports/schema";

export const princeOfPersiaSandsOfTimeAndroid: Port = {
  schema: "port",
  id: "prince-of-persia-sands-of-time-android",
  title: "Prince of Persia: The Sands of Time (Android)",
  game: "Prince of Persia: The Sands of Time",
  developers: ["FulGerNet"],
  publisher: "Ubisoft",
  originalYear: 2003,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["android", "windows"],
  status: "beta",
  release: { version: "0.2.0", date: "2026-10-21" },
  sources: ["https://github.com/FulGerNet/rePOP"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-22",
  originalSystems: ["Xbox"],
  summary: "Prince of Persia: The Sands of Time is a action-adventure game in 2003.",
  summaryEs: "Prince of Persia: The Sands of Time es un videojuego de acción y aventura en 2003.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/FulGerNet/rePOP/releases/download/reSOTv0.5.0/sot-xbox-retail.exe",
      size: "49.7 MB",
    },
    {
      label: "Windows",
      url: "https://github.com/FulGerNet/rePOP/releases/download/reSOTv0.5.0/sot-xbox-demo.exe",
      size: "40.7 MB",
    },
    {
      label: "Android",
      url: "https://github.com/FulGerNet/rePOP/releases/download/reSOTv0.5.0/reSOT-android.apk",
      size: "31.0 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/FulGerNet/rePOP/HEAD/docs/media/gameplay-xbox-demo.jpg",
      alt: "Prince of Persia: The Sands of Time port screenshot",
      credit: "FulGerNet/rePOP",
    },
    {
      src: "https://raw.githubusercontent.com/FulGerNet/rePOP/HEAD/docs/media/gameplay-xbox-retail.jpg",
      alt: "Prince of Persia: The Sands of Time port screenshot",
      credit: "FulGerNet/rePOP",
    },
  ],
  cover: {
    src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/13600/header.jpg?t=1720535333",
    alt: "Prince of Persia: The Sands of Time (Steam header)",
    credit: "Steam",
  },
  notes: "Static recompilation of the original Xbox Prince of Persia trilogy for Android and PC, starting with The Sands of Time. Bring your own disc.",
  notesEs: "Recompilación estática de la trilogía original de Prince of Persia de Xbox para Android y PC, empezando por The Sands of Time. Aporta tu propio disco.",
};
