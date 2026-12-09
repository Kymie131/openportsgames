import type { Port } from "@/lib/ports/schema";

export const harvestMoon64Recomp: Port = {
  schema: "port",
  id: "harvest-moon-64-recomp",
  title: "Harvest Moon 64 Recompiled",
  game: "Harvest Moon 64",
  developers: ["Victor Interactive Software"],
  publisher: "Nintendo",
  originalYear: 1999,
  genre: "rpg",
  openSource: true,
  portType: "recompilation",
  platforms: ["windows", "linux", "macos"],
  status: "stable",
  release: { version: "1.2.2", date: "2026-09-25" },
  sources: ["https://github.com/HarvestMoon64Recomp/HarvestMoon64Recomp"],
  discord: "https://discord.gg/AWZThJ4dPf",
  license: { spdx: "GPL-3.0" },
  verified: false,
  originalSystems: ["Nintendo 64"],
  features: ["Widescreen and ultrawide support", "Mod support", "Windows, Linux and macOS builds"],
  featuresEs: [
    "Soporte panorámico y ultrapanorámico",
    "Soporte de mods",
    "Builds para Windows, Linux y macOS",
  ],
  summary: "Harvest Moon 64, released in Japan as Bokujō Monogatari 2 (牧場物語2), is a 1999 farm simulation video game developed by Victor Interactive Software for the Nintendo 64 console. It was published by Victor Interactive in Japan and by Natsume Inc. in North America. It is the third game in the Story of Seasons series.",
  summaryEs: "Harvest Moon 64 es un videojuego de simulación publicado por Winning Entertainment Group en 1999.",
  notes: "Recompilation of Harvest Moon 64; the player supplies their own legally obtained game.",
  notesEs:
    "Recompilación de Harvest Moon 64; el jugador aporta su propio juego obtenido legalmente.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/HarvestMoon64Recomp/HarvestMoon64Recomp/releases/download/v1.2.2/HarvestMoon64Recompiled-v1.2.2-Windows.zip",
      size: "16.9 MB",
    },
    {
      label: "macOS",
      url: "https://github.com/HarvestMoon64Recomp/HarvestMoon64Recomp/releases/download/v1.2.2/HarvestMoon64Recompiled-v1.2.2-macOS.zip",
      size: "14.4 MB",
    },
    {
      label: "Linux x64",
      url: "https://github.com/HarvestMoon64Recomp/HarvestMoon64Recomp/releases/download/v1.2.2/HarvestMoon64Recompiled-v1.2.2-Linux-X64.zip",
      size: "6.9 MB",
    },
    {
      label: "Linux arm64",
      url: "https://github.com/HarvestMoon64Recomp/HarvestMoon64Recomp/releases/download/v1.2.2/HarvestMoon64Recompiled-v1.2.2-Linux-ARM64.zip",
      size: "6.8 MB",
    },
    {
      label: "Linux x64",
      url: "https://github.com/HarvestMoon64Recomp/HarvestMoon64Recomp/releases/download/v1.2.2/HarvestMoon64Recompiled-v1.2.2-Linux-Flatpak-X64.zip",
      size: "4.5 MB",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Boxarts/Harvest%20Moon%2064%20(USA).png",
    alt: "Harvest Moon 64 (box art)",
    credit: "Box art",
  },
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Snaps/Harvest%20Moon%2064%20(USA).png",
      alt: "Harvest Moon 64 (screenshot)",
      credit: "Libretro",
    },
  ],
};
