import type { Port } from "@/lib/ports/schema";

export const HarryPotterAndThePrisonerOfAzkaban: Port = {
  schema: "port",
  id: "harry-potter-and-the-prisoner-of-azkaban",
  title: "Harry Potter and the Prisoner of Azkaban",
  game: "Harry Potter and the Prisoner of Azkaban",
  developers: ["holly-hacker"],
  publisher: "Electronic Arts",
  originalYear: 2004,
  portType: "decompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/holly-hacker/hp3-gba-decomp"],
  license: { spdx: "NOASSERTION" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Game Boy Advance"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Game_Boy_Advance/master/Named_Snaps/Harry%20Potter%20and%20the%20Prisoner%20of%20Azkaban%20(USA%2C%20Europe)%20(En%2CFr%2CDe%2CEs%2CIt%2CNl%2CDa).png",
      alt: "Harry Potter and the Prisoner of Azkaban gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Nintendo%20-%20Game%20Boy%20Advance/Named_Boxarts/Harry%20Potter%20and%20the%20Prisoner%20of%20Azkaban%20(USA,%20Europe)%20(En,Fr,De,Es,It,Nl,Da).png",
    alt: "Harry Potter and the Prisoner of Azkaban (box art)",
    credit: "Box art",
  },
  summary: "Harry Potter and the Prisoner of Azkaban is a 2004 action-adventure game. The game is based on the 2004 film of the same name from the Harry Potter franchise. The game was developed by KnowWonder, Griptonite Games, and EA UK each for different consoles and was published by Electronic Arts under the EA Games label. The game was released as a trio, with separate versions for Game Boy Advance, Microsoft Windows, and home consoles. The game received mixed reviews by critics.",
  summaryEs: "Harry Potter y el prisionero de Azkaban es un videojuego de acción-aventura, distribuido por Electronic Arts y Warner Bros. Interactive Entertainment, Inc., lanzado en 2004 para las plataformas de PC, Game Boy Advance, Xbox, PlayStation 2 y Nintendo GameCube.",
  notes: "A heavily AI-assisted decomp experiment.",
  notesEs: "Experimento de decompilación fuertemente asistido por IA.",
};
