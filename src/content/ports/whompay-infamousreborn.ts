import type { Port } from "@/lib/ports/schema";

export const whompayInfamousreborn: Port = {
  schema: "port",
  id: "whompay-infamousreborn",
  title: "inFamous",
  game: "inFamous",
  developers: ["whompay"],
  publisher: "Sony Interactive Entertainment",
  originalYear: 2009,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "1.1", date: "2026-10-22" },
  sources: ["https://github.com/whompay/inFAMOUSreborn"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["PlayStation 3"],
  summary: "Infamous is a 2009 action-adventure video game developed by Sucker Punch Productions and published by Sony Computer Entertainment for the PlayStation 3. The player controls the protagonist Cole MacGrath, a bike messenger caught in the center of an explosion that devastates several city blocks of the fictional Empire City. The explosion sends the city into chaos while Cole finds himself with new electricity-based super powers.",
  summaryEs: "Infamous es un videojuego de acción-aventura no lineal de mundo abierto de 2009 desarrollado por Sucker Punch Productions y publicado por Sony Computer Entertainment para la PlayStation 3. El jugador controla al protagonista Cole MacGrath, un mensajero en bicicleta atrapado en el centro de una explosión que devasta varias cuadras de la ciudad ficticia Empire City. La explosión envía a la ciudad al caos mientras Cole se encuentra con nuevos superpoderes basados en la electricidad.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/whompay/inFAMOUSreborn/releases/download/1.1/inFamous.Setup.FIXED.exe",
      size: "88.1 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation_3/master/Named_Snaps/inFamous%20(USA)%20(En%2CFr%2CEs)%20(v01.00).png",
      alt: "inFamous gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://openportsgames.com/covers/generated/infamous.svg",
    alt: "inFamous (generated cover)",
    credit: "OpenPortsGames",
  },
  notes: "inFamous: static recompilation by whompay for Windows. Bring your own copy of the game.",
  notesEs: "inFamous: recompilación estática de whompay para Windows. Aporta tu propia copia del juego.",
};
