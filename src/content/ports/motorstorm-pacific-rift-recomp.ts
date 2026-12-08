import type { Port } from "@/lib/ports/schema";

export const motorstormPacificRiftRecomp: Port = {
  schema: "port",
  id: "motorstorm-pacific-rift-recomp",
  title: "MotorStorm: Pacific Rift (Recomp)",
  game: "MotorStorm: Pacific Rift",
  developers: ["OddTrie"],
  publisher: "Sony Computer Entertainment",
  originalYear: 2008,
  portType: "recompilation",
  genre: "racing",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "alpha",
  release: { version: "0.1.5", date: "2026-12-08" },
  sources: ["https://github.com/OddTrie/MotorstormPCificRift"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-08",
  originalSystems: ["PlayStation 3"],
  summary:
    "MotorStorm: Pacific Rift is a 2008 racing game developed by Evolution Studios and published by Sony Computer Entertainment. It races across a tropical island.",
  summaryEs:
    "MotorStorm: Pacific Rift es un juego de carreras de 2008 desarrollado por Evolution Studios y publicado por Sony Computer Entertainment. Compite por una isla tropical.",
  notes: "Static recompilation of the PS3 game for PC. Requires your own copy.",
  notesEs: "Recompilación estática del juego de PS3 para PC. Requiere tu propia copia.",
  cover: {
    src: "https://openportsgames.com/covers/generated/motorstorm-pacific-rift.svg",
    alt: "MotorStorm: Pacific Rift (generated cover)",
    credit: "OpenPortsGames",
  },
};
