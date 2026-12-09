import type { Port } from "@/lib/ports/schema";

export const mobileSuitGundamSeedBattleAssaultRecomp: Port = {
  schema: "port",
  id: "mobile-suit-gundam-seed-battle-assault-recomp",
  title: "Gundam SEED: Battle Assault Recompiled",
  game: "Mobile Suit Gundam SEED: Battle Assault",
  developers: ["PortsDR"],
  publisher: "Bandai",
  originalYear: 2004,
  portType: "recompilation",
  genre: "fighting",
  openSource: false,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: null, date: null },
  sources: ["https://github.com/omegakatana92/Gundam-Seed-Battle-Assault-Recomp"],
  license: { spdx: "NOASSERTION", note: "no public repository or license" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Game Boy Advance"],
  summary: "Mobile Suit Gundam SEED: Battle Assault is a fighting game published by Bandai in 2004.",
  summaryEs: "Mobile Suit Gundam SEED: Battle Assault es un videojuego de lucha publicado por Bandai en 2004.",
  notes:
    "A PortsDR community listing; no repository or release is public. The original game is required.",
  notesEs:
    "Ficha comunitaria de PortsDR; no hay repositorio ni release públicos. Hace falta el juego original.",
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Game_Boy_Advance/master/Named_Boxarts/Mobile%20Suit%20Gundam%20Seed%20-%20Battle%20Assault%20(USA).png",
    alt: "Mobile Suit Gundam SEED: Battle Assault (box art)",
    credit: "Box art",
  },
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Game_Boy_Advance/master/Named_Snaps/Mobile%20Suit%20Gundam%20Seed%20-%20Battle%20Assault%20(USA).png",
      alt: "Mobile Suit Gundam SEED: Battle Assault (screenshot)",
      credit: "Libretro",
    },
  ],
};
