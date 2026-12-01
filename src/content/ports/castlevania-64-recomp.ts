import type { Port } from "@/lib/ports/schema";

export const castlevania64Recomp: Port = {
  schema: "port",
  id: "castlevania-64-recomp",
  title: "Castlevania 64 Recompiled",
  game: "Castlevania",
  developers: ["spacefarergames"],
  publisher: "Konami",
  originalYear: 1999,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: null, date: null },
  sources: ["https://github.com/spacefarergames/CV64-Recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo 64"],
  related: ["castlevania-legacy-of-darkness-recomp"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/spacefarergames/CV64-Recomp/releases/download/Releases/Castlevania.64_Recomp_Claude1.1_Release.zip",
      size: "525.1 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Snaps/Castlevania%20(USA).png",
      alt: "Castlevania gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Nintendo%20-%20Nintendo%20Entertainment%20System/Named_Boxarts/Castlevania%20(Europe)%20(Virtual%20Console).png",
    alt: "Castlevania (box art)",
    credit: "Box art",
  },
  summary: "Castlevania, also informally referred to as Castlevania 64, is a 1999 action-adventure game developed and published by Konami for the Nintendo 64. An expanded version of the game, Castlevania: Legacy of Darkness, was released later in the same year.",
  summaryEs: "Castlevania, conocido como Castlevania 64, es un videojuego de 1999 publicado para Nintendo 64. Es el primer videojuego 3D de la serie Castlevania, y el primero que salió en el Nintendo 64. Fue desarrollado por KCEK.",
  notes: "Static recompilation and remaster of Castlevania (Nintendo 64, 1999), also known as Castlevania 64: native PC port with refactored code and modern presentation. Bring your own ROM.",
  notesEs: "Recompilación estática y remaster de Castlevania (Nintendo 64, 1999), conocido como Castlevania 64: port nativo a PC con código refactorizado y presentación moderna. Aporta tu propia ROM.",
};
