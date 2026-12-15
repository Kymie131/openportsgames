import type { Port } from "@/lib/ports/schema";

export const castlevaniaCircleOfTheMoonRecomp: Port = {
  schema: "port",
  id: "castlevania-circle-of-the-moon-recomp",
  title: "Castlevania: Circle of the Moon Recompiled",
  game: "Castlevania: Circle of the Moon",
  developers: ["Zaxaerith"],
  publisher: "Konami",
  originalYear: 2001,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "beta",
  release: { version: null, date: null },
  sources: ["https://github.com/Zaxaerith/CastlevaniaCircleOfTheMoonRecomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  originalSystems: ["Game Boy Advance"],
  summary: "Castlevania: Circle of the Moon, titled Castlevania in PAL regions, is a 2001 action role-playing game developed and published by Konami for the Game Boy Advance handheld game console. The game was developed as a stand-alone title in the Castlevania series and as a launch title for the Game Boy Advance.",
  summaryEs: "Castlevania: Circle of the Moon, conocido en Japón como Devil's Castle Dracula: Circle of the Moon fue el primer videojuego de la saga Castlevania para Game Boy Advance de Nintendo. El personaje principal es Nathan Graves, el cual fue entrenado por Morris Baldwing, quien encerró a Drácula junto a los padres de Nathan 10 años atrás.",
  notes:
    "Static recompilation of Castlevania: Circle of the Moon (GBA) with the gbarecomp framework. It requires your own game data.",
  notesEs:
    "Recompilación estática de Castlevania: Circle of the Moon (GBA) con el framework gbarecomp. Requiere tus propios datos del juego.",
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Game_Boy_Advance/master/Named_Boxarts/Castlevania%20-%20Circle%20of%20the%20Moon%20(USA)%20(Castlevania%20Advance%20Collection).png",
    alt: "Castlevania: Circle of the Moon (box art)",
    credit: "libretro",
  },
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Game_Boy_Advance/master/Named_Snaps/Castlevania%20-%20Circle%20of%20the%20Moon%20(USA)%20(Virtual%20Console).png",
      alt: "Castlevania: Circle of the Moon (screenshot)",
      credit: "Libretro",
    },
  ],
};
