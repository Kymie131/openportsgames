import type { Port } from "@/lib/ports/schema";

export const bioshockNativeRecomp: Port = {
  schema: "port",
  id: "bioshock-native-recomp",
  title: "BioShock (Native ReComp)",
  game: "BioShock",
  developers: ["EddyGameDev"],
  publisher: "2K Games",
  originalYear: 2007,
  portType: "recompilation",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "android"],
  status: "alpha",
  release: { version: "0.0.8.2-experimental", date: "2026-11-26" },
  sources: ["https://github.com/EddyGameDev/bioshock1-native-recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-08",
  originalSystems: ["Xbox 360"],
  summary:
    "BioShock is a 2007 first-person shooter developed by 2K Boston and published by 2K Games. Jack explores the underwater city of Rapture.",
  summaryEs:
    "BioShock es un shooter en primera persona de 2007 desarrollado por 2K Boston y publicado por 2K Games. Jack explora la ciudad submarina de Rapture.",
  notes:
    "Static recompilation launchers for Windows and Android. Experimental; requires your own copy.",
  notesEs:
    "Launchers de recompilación estática para Windows y Android. Experimental; requiere tu propia copia.",
  cover: {
    src: "https://openportsgames.com/covers/generated/bioshock.svg",
    alt: "BioShock (generated cover)",
    credit: "OpenPortsGames",
  },
};
