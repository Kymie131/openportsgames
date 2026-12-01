import type { Port } from "@/lib/ports/schema";

export const aceCombat5LinuxRecomp: Port = {
  schema: "port",
  id: "ace-combat-5-linux-recomp",
  title: "Ace Combat 5 (Linux Performance Fork)",
  game: "Ace Combat 5: The Unsung War",
  developers: ["Harold0777"],
  publisher: "Namco",
  originalYear: 2004,
  portType: "recompilation",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["linux"],
  status: "alpha",
  release: { version: "0.3.6", date: "2026-11-16" },
  sources: ["https://github.com/Harold0777/eagle_five_recomp"],
  license: { spdx: "Apache-2.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation 2"],
  related: ["ace-combat-5-recomp"],
  downloads: [
    {
      label: "Linux x64",
      url: "https://github.com/Harold0777/eagle_five_recomp/releases/download/v0.3.0/ac5-recomp-v0.3.0-linux-x86_64.tar.gz",
      size: "15.6 MB",
    },
    {
      label: "Linux x64",
      url: "https://github.com/Harold0777/eagle_five_recomp/releases/download/v0.3.0/EagleFive-x86_64.AppImage",
      size: "14.9 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation_2/master/Named_Snaps/Ace%20Combat%205%20-%20The%20Unsung%20War%20(USA)%20(En%2CJa).png",
      alt: "Ace Combat 5: The Unsung War gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/commons/7/7e/Ace_Combat_5_The_Unsung_War_Game_Cover.png",
    alt: "Ace Combat 5: The Unsung War (box art)",
    credit: "Wikipedia",
  },
  summary: "Ace Combat 5: The Unsung War is a 2004 combat flight simulation game developed and published by Namco for the PlayStation 2. It is the fifth entry in the Ace Combat series, serving as a sequel to Ace Combat 04: Shattered Skies, and is likewise also set in the series' fictional universe of Strangereal. Set in 2010, the game's story follows fighter pilot \"Blaze\" and his squadron as they fight in a war between the superpower states of Osea and Yuktobania, and uncover the major conspiracy fueling the conflict that threatens to destroy both belligerents.",
  summaryEs: "Ace Combat 5: The Unsung War, lanzado como Ace Combat: Squadron Leader en Europa, es un videojuego basado en la aviación militar para la plataforma PlayStation 2. Es la quinta entrega de la saga Ace Combat y narra los hechos posteriores al Ace Combat Zero, de la guerra ficticia Circum-Pacífica. El videojuego fue lanzado al mercado entre 2004 y 2005, dependiendo en cada país.",
  notes: "Static recompilation of Ace Combat 5: The Unsung War (USA) for Linux, presented as a Linux performance fork of the project. Requires Vulkan 1.2+. Latest release: v0.3.0.",
  notesEs: "Recompilación estática de Ace Combat 5: The Unsung War (USA) para Linux, presentada como fork de rendimiento para Linux del proyecto. Requiere Vulkan 1.2+. Última release: v0.3.0.",
};
