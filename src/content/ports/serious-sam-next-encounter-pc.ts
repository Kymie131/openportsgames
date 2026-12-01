import type { Port } from "@/lib/ports/schema";

export const seriousSamNextEncounterPc: Port = {
  schema: "port",
  id: "serious-sam-next-encounter-pc",
  title: "Serious Sam: Next Encounter (PC)",
  game: "Serious Sam: Next Encounter",
  developers: ["takoshero96"],
  publisher: "Global Star Software",
  originalYear: 2004,
  portType: "recompilation",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: null, date: null },
  sources: ["https://github.com/takoshero96/Silly-ReEncounter"],
  license: { spdx: "NOASSERTION", note: "license not declared in the repository" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["GameCube"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_GameCube/master/Named_Snaps/Serious%20Sam%20-%20Next%20Encounter%20(USA)%20(Rev%201).png",
      alt: "Serious Sam: Next Encounter gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/6/64/Serious_Sam_Next_Encounter.jpg",
    alt: "Serious Sam: Next Encounter (box art)",
    credit: "Wikipedia",
  },
  summary: "Serious Sam: Next Encounter is a 2004 first-person shooter game developed by Climax Solent and published by Global Star Software. As a spin-off in the Serious Sam series, it follows Sam \"Serious\" Stone, who tracks an unidentified enemy through ancient Rome, feudal China and Atlantis, and eliminates the forces the enemy controls to eventually uncover their identity. The player controls Sam through enclosed levels, fighting waves of enemies with an assortment of weapons and, occasionally, vehicles.",
  summaryEs: "Serious Sam: Next Encounter es un videojuego de disparos publicado por 2K Play en 2004.",
  notes: "Serious Sam: Next Encounter (Global Star Software, 2004) running on Windows through static recompilation. Latest release: update. You need your own copy of the game.",
  notesEs: "Serious Sam: Next Encounter (Global Star Software, 2004) en Windows mediante recompilación estática. Última release: update. Necesitas tu propia copia del juego.",
};
