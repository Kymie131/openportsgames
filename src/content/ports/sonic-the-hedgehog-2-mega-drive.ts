import type { Port } from "@/lib/ports/schema";

export const sonicTheHedgehog2MegaDrive: Port = {
  schema: "port",
  id: "sonic-the-hedgehog-2-mega-drive",
  title: "Sonic the Hedgehog 2 (Mega Drive)",
  game: "Sonic the Hedgehog 2",
  developers: ["mstan"],
  publisher: "Sega",
  originalYear: 1992,
  portType: "recompilation",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["genesis"],
  status: "beta",
  release: { version: "0.9.23", date: "2026-11-10" },
  sources: ["https://github.com/mstan/SonicTheHedgehog2Recomp"],
  license: { spdx: "NOASSERTION", note: "license not declared in the repository" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Sega Mega Drive / Genesis"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/mstan/SonicTheHedgehog2Recomp/releases/download/v0.9.23/SonicTheHedgehog2Recomp-windows-x64-v0.9.23.zip",
      size: "7.8 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sega_-_Mega_Drive_-_Genesis/master/Named_Snaps/Sonic%20The%20Hedgehog%202%20(World).png",
      alt: "Sonic the Hedgehog 2 gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/0/0c/Sonic_2_US_Cover.jpg",
    alt: "Sonic the Hedgehog 2 (box art)",
    credit: "Wikipedia",
  },
  summary: "Sonic the Hedgehog 2 is a 1992 platform game developed by Sega Technical Institute (STI) for the Sega Genesis. Players control Sonic as he attempts to stop Doctor Robotnik from stealing the Chaos Emeralds to power his space station, the Death Egg. Like the first Sonic the Hedgehog (1991), players traverse side-scrolling levels at high speeds while collecting rings, defeating enemies, and fighting bosses. Sonic 2 introduces Sonic's sidekick Miles \"Tails\" Prower and features faster gameplay, larger levels, a multiplayer mode, and special stages featuring pre-rendered 3D graphics.",
  summaryEs: "Sonic the Hedgehog 2 es un videojuego de plataformas en 1992.",
  notes: "Sonic the Hedgehog 2 (Sega, 1992) running on genesis through static recompilation. Latest release: v0.8.3. You need your own copy of the game.",
  notesEs: "Sonic the Hedgehog 2 (Sega, 1992) en genesis mediante recompilación estática. Última release: v0.8.3. Necesitas tu propia copia del juego.",
};
