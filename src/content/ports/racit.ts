import type { Port } from "@/lib/ports/schema";

export const racit: Port = {
  schema: "port",
  id: "racit",
  title: "Ratchet & Clank: A Crack in Time (RACiT)",
  game: "Ratchet & Clank: A Crack in Time",
  developers: ["HighDrexler"],
  publisher: "Sony Computer Entertainment",
  originalYear: 2009,
  portType: "recompilation",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "android"],
  status: "beta",
  release: { version: "1.6", date: "2026-12-23" },
  sources: ["https://github.com/HighDrexler/RACiT"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["PlayStation 3"],
  summary:
    "Ratchet & Clank: A Crack in Time is a 2009 platformer developed by Insomniac Games and published by Sony Computer Entertainment for PlayStation 3. Ratchet searches for Clank while fighting Dr. Nefarious across the Great Clock.",
  summaryEs:
    "Ratchet & Clank: A Crack in Time es un plataformas de 2009 desarrollado por Insomniac Games y publicado por Sony Computer Entertainment para PlayStation 3. Ratchet busca a Clank mientras lucha contra el Dr. Nefarious en el Gran Reloj.",
  notes:
    "Static recompilation of the PS3 game with native Windows, Linux and Android builds. Requires your own copy of the game.",
  notesEs:
    "Recompilación estática del juego de PS3 con builds nativas para Windows, Linux y Android. Requiere tu propia copia del juego.",
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/4/44/Ratchet_%26_Clank_Future-_A_Crack_in_Time.jpg",
    alt: "Ratchet & Clank: A Crack in Time (box art)",
    credit: "Wikipedia",
  },
};
