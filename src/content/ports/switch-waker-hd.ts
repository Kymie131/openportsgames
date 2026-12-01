import type { Port } from "@/lib/ports/schema";

export const switchWakerHd: Port = {
  schema: "port",
  id: "switch-waker-hd",
  title: "Wind Waker HD (Nintendo Switch)",
  game: "The Legend of Zelda: The Wind Waker HD",
  developers: ["centollOS"],
  publisher: "Nintendo",
  originalYear: 2013,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["switch"],
  status: "beta",
  release: { version: "1.2.2", date: "2026-11-07" },
  sources: ["https://github.com/centollOS/SwitchWakerHD"],
  license: { spdx: "MPL-2.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Wii U"],
  related: ["wind-waker-hd-recomp","wind-waker-recomp"],
  downloads: [
    {
      label: "Switch",
      url: "https://github.com/centollOS/SwitchWakerHD/releases/download/v1.2.2/SwitchWakerHD-Installer-macOS-Intel.zip",
      size: "43.8 MB",
    },
    {
      label: "Switch",
      url: "https://github.com/centollOS/SwitchWakerHD/releases/download/v1.2.2/SwitchWakerHD-Installer-macOS-AppleSilicon.zip",
      size: "42.2 MB",
    },
    {
      label: "Switch x64",
      url: "https://github.com/centollOS/SwitchWakerHD/releases/download/v1.2.2/SwitchWakerHD-Installer-linux-x64.tar.gz",
      size: "36.6 MB",
    },
    {
      label: "Switch arm64",
      url: "https://github.com/centollOS/SwitchWakerHD/releases/download/v1.2.2/SwitchWakerHD-Installer-linux-arm64.tar.gz",
      size: "34.9 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Wii_U/master/Named_Snaps/Legend%20of%20Zelda%2C%20The%20-%20The%20Wind%20Waker%20HD%20(USA%2C%20Asia)%20(En%2CFr%2CEs).png",
      alt: "The Legend of Zelda: The Wind Waker HD gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/7/79/The_Legend_of_Zelda_The_Wind_Waker.jpg",
    alt: "The Legend of Zelda: The Wind Waker HD (box art)",
    credit: "Wikipedia",
  },
  summary: "The Legend of Zelda: The Wind Waker is a 2002 action-adventure game developed and published by Nintendo for the GameCube. An installment in The Legend of Zelda series, it was released in Japan on December 13, 2002, in North America on March 23, 2003, and in Europe on May 2, 2003.",
  summaryEs: "The Legend of Zelda: The Wind Waker HD es un videojuego de acción y aventura publicado por Nintendo en 2013.",
  notes: "Wind Waker HD (Wii U, 2013) statically recompiled for Nintendo Switch homebrew with a deko3d renderer. Requires your own game dump. Latest release: v0.4.7.",
  notesEs: "Wind Waker HD (Wii U, 2013) recompilado estáticamente para homebrew de Nintendo Switch con un render deko3d. Requiere tu propio volcado del juego. Última release: v0.4.7.",
};
