import type { Port } from "@/lib/ports/schema";

export const aceCombat5Recomp: Port = {
  schema: "port",
  id: "ace-combat-5-recomp",
  title: "Ace Combat 5 Recompiled",
  game: "Ace Combat 5: The Unsung War",
  developers: ["PortsDR"],
  publisher: "Namco",
  originalYear: 2004,
  portType: "recompilation",
  genre: "shooter",
  openSource: false,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "3.0", date: "2026-10-24" },
  sources: ["https://github.com/sal063/Ace-Combat-5-Static-recompilation"],
  license: { spdx: "NOASSERTION", note: "no public repository or license" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation 2"],
  summary: "Ace Combat 5: The Unsung War is a 2004 combat flight simulation game developed and published by Namco for the PlayStation 2. It is the fifth entry in the Ace Combat series, serving as a sequel to Ace Combat 04: Shattered Skies, and is likewise also set in the series' fictional universe of Strangereal. Set in 2010, the game's story follows fighter pilot \"Blaze\" and his squadron as they fight in a war between the superpower states of Osea and Yuktobania, and uncover the major conspiracy fueling the conflict that threatens to destroy both belligerents.",
  summaryEs: "Ace Combat 5: The Unsung War, lanzado como Ace Combat: Squadron Leader en Europa, es un videojuego basado en la aviación militar para la plataforma PlayStation 2. Es la quinta entrega de la saga Ace Combat y narra los hechos posteriores al Ace Combat Zero, de la guerra ficticia Circum-Pacífica. El videojuego fue lanzado al mercado entre 2004 y 2005, dependiendo en cada país.",
  notes: "Tracked by PortsDR. No public repo is linked yet, and you supply the game files.",
  notesEs: "Seguido por PortsDR. Todavía no hay repo público, y tú aportas los archivos del juego.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/sal063/Ace-Combat-5-Static-recompilation/releases/download/V3.0/Release.rar",
      size: "12.2 MB",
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
};
