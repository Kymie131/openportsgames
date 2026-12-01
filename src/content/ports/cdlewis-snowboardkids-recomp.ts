import type { Port } from "@/lib/ports/schema";

export const cdlewisSnowboardkidsRecomp: Port = {
  schema: "port",
  id: "cdlewis-snowboardkids-recomp",
  title: "Snowboard Kids (Snowboard Kids: Recompiled)",
  game: "Snowboard Kids",
  developers: ["cdlewis"],
  publisher: "Atlus",
  originalYear: 1997,
  portType: "recompilation",
  genre: "racing",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "beta",
  release: { version: "1.0.6", date: "2026-10-13" },
  sources: ["https://github.com/cdlewis/snowboardkids-recomp"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["Nintendo 64"],
  summary: "Snowboard Kids , is a snowboarding video game for the Nintendo 64. It was developed by Racdym and published by Atlus. Many reviewers compared its style to that of the Mario Kart series. An enhanced port, Snowboard Kids Plus, was released in Japan in January 1999 for the PlayStation.",
  summaryEs: "Snowboard Kids es un videojuego de snowboard para Nintendo 64. Ha sido desarrollado por Racdym y distribuido por Atlus. El juego presenta a niños de 10 años de edad que practican snowboard a través de varias pistas, no necesariamente con nieve. Su estilo es comparado en muchas revisiones al de la serie Mario Kart.",
  downloads: [
    {
      label: "Linux x64",
      url: "https://github.com/cdlewis/snowboardkids-recomp/releases/download/v1.0.9/SnowboardKidsRecompiled-AppImage-X64.AppImage",
      size: "41.4 MB",
    },
    {
      label: "Linux arm64",
      url: "https://github.com/cdlewis/snowboardkids-recomp/releases/download/v1.0.9/SnowboardKidsRecompiled-AppImage-ARM64.AppImage",
      size: "40.5 MB",
    },
    {
      label: "macOS",
      url: "https://github.com/cdlewis/snowboardkids-recomp/releases/download/v1.0.9/SnowboardKidsRecompiled-macOS.zip",
      size: "23.7 MB",
    },
    {
      label: "Windows",
      url: "https://github.com/cdlewis/snowboardkids-recomp/releases/download/v1.0.9/SnowboardKidsRecompiled-Windows.zip",
      size: "22.6 MB",
    },
    {
      label: "Linux x64",
      url: "https://github.com/cdlewis/snowboardkids-recomp/releases/download/v1.0.9/SnowboardKidsRecompiled-Linux-X64.tar.gz",
      size: "13.0 MB",
    },
    {
      label: "Linux arm64",
      url: "https://github.com/cdlewis/snowboardkids-recomp/releases/download/v1.0.9/SnowboardKidsRecompiled-Linux-ARM64.tar.gz",
      size: "12.9 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Snaps/Snowboard%20Kids%20(USA).png",
      alt: "Snowboard Kids gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/5/58/Snowboard_Kids_Box.jpg",
    alt: "Snowboard Kids (box art)",
    credit: "Wikipedia",
  },
  notes: "Snowboard Kids: static recompilation by cdlewis for Windows, Linux, macOS. Bring your own copy of the game.",
  notesEs: "Snowboard Kids: recompilación estática de cdlewis para Windows, Linux, macOS. Aporta tu propia copia del juego.",
};
