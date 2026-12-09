import type { Port } from "@/lib/ports/schema";

export const sonic3Air: Port = {
  schema: "port",
  id: "sonic-3-air",
  title: "Sonic 3 Air",
  game: "Sonic the Hedgehog 3 & Knuckles",
  developers: ["Eukaryot"],
  publisher: "Sega",
  originalYear: 1994,
  genre: "platformer",
  openSource: true,
  portType: "source-port",
  platforms: ["windows", "linux", "macos", "android"],
  status: "stable",
  release: { version: "26.03.28.0", date: "2026-03-28" },
  sources: ["https://github.com/Eukaryot/sonic3air"],
  license: { spdx: "GPL-3.0" },
  verified: true,
  verifiedAt: "2026-10-01",
  originalSystems: ["Sega Mega Drive / Genesis"],
  features: ["Cross-platform desktop builds", "Android build", "Enhanced modes and level options"],
  featuresEs: [
    "Builds de escritorio multiplataforma",
    "Build para Android",
    "Modos mejorados y opciones de niveles",
  ],
  summary: "Sonic the Hedgehog 3 is a 1994 platform game developed by Sega Technical Institute and published by Sega for the Sega Genesis. Like previous Sonic games, players traverse side-scrolling levels while collecting rings and defeating enemies. They control Sonic and Tails, who attempt to retrieve the Chaos Emeralds to stop Doctor Robotnik from relaunching his space station, the Death Egg, after it crash-lands on a mysterious floating island. Sonic 3 introduces Knuckles the Echidna, the island guardian, who lays traps for Sonic and Tails.",
  summaryEs: "Sonic the Hedgehog 3 es un videojuego de plataformas de 1994 desarrollado y publicado por Sega para Sega Genesis. Al igual que los juegos anteriores de Sonic, los jugadores recorren niveles de desplazamiento lateral mientras recolectan anillos y derrotan enemigos. Controlan a Sonic y Tails, quienes intentan recuperar las Chaos Emeralds para evitar que el Doctor Robotnik relance su estación espacial, el Death Egg, después de que se estrelle en una misteriosa isla flotante. Sonic 3 presenta a Knuckles the Echidna, el guardián de la isla, que pone trampas para Sonic y Tails.",
  notes: "Enhanced fork of Sonic Retro's engine for Sonic 3 and Sonic & Knuckles.",
  notesEs: "Fork mejorado del motor de Sonic Retro para Sonic 3 y Sonic & Knuckles.",
  downloads: [
    {
      label: "Android",
      url: "https://github.com/Eukaryot/sonic3air/releases/download/v26.03.28.0-stable/sonic3air_game.apk",
      size: "41.7 MB",
    },
    {
      label: "macOS",
      url: "https://github.com/Eukaryot/sonic3air/releases/download/v26.03.28.0-stable/sonic3air_mac_260328.dmg",
      size: "23.2 MB",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Sega_-_Mega_Drive_-_Genesis/master/Named_Boxarts/Sonic%20_%20Knuckles%20%2B%20Sonic%20The%20Hedgehog%20(USA).png",
    alt: "Sonic the Hedgehog 3 & Knuckles (box art)",
    credit: "Box art",
  },
};
