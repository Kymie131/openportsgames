import type { Port } from "@/lib/ports/schema";

export const vpw2Recomp: Port = {
  schema: "port",
  id: "vpw2-recomp",
  title: "Virtual Pro Wrestling 2",
  game: "Virtual Pro Wrestling 2",
  developers: ["jessetbh"],
  publisher: "Asmik Ace",
  originalYear: 2000,
  portType: "recompilation",
  genre: "fighting",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: null, date: null },
  sources: ["https://github.com/jessetbh/VPW2Recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  originalSystems: ["Nintendo 64"],
  summary: "Virtual Pro Wrestling is a professional wrestling video game series developed by AKI Corporation and published by Asmik Ace exclusively in Japan. The series started in 1996 with the release of the first Virtual Pro Wrestling for the PlayStation, which was localized in the West as WCW vs. the World. Two other games in the series were released exclusively for the Nintendo 64, Virtual Pro Wrestling 64 and Virtual Pro Wrestling 2.",
  summaryEs: "El término null, nulo o nil es a menudo utilizado en la computación para hacer referencia a la nada. Su significado y uso varía según el lenguaje de programación.",
  notes:
    "Static recompilation of Virtual Pro Wrestling 2 (N64) with N64Recomp and the RT64 renderer. It requires a copy of the game.",
  notesEs:
    "Recompilación estática de Virtual Pro Wrestling 2 (N64) con N64Recomp y el renderizador RT64. Requiere una copia del juego.",
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Boxarts/Virtual%20Pro%20Wrestling%202%20-%20Oudou%20Keishou%20(Japan).png",
    alt: "Virtual Pro Wrestling 2 (box art)",
    credit: "Box art",
  },
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Snaps/Virtual%20Pro%20Wrestling%202%20-%20Oudou%20Keishou%20(Japan).png",
      alt: "Virtual Pro Wrestling 2 (screenshot)",
      credit: "Libretro",
    },
  ],
};
