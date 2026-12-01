import type { Port } from "@/lib/ports/schema";

export const mechassault2Pc: Port = {
  schema: "port",
  id: "mechassault-2-pc",
  title: "MechAssault 2: Lone Wolf (PC)",
  game: "MechAssault 2: Lone Wolf",
  developers: ["Mazillion"],
  publisher: "Microsoft Game Studios",
  originalYear: 2004,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "1.2.2", date: "2026-12-01" },
  sources: ["https://github.com/Mazillion/MechAssault2-PC-Recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["Xbox"],
  summary:
    "MechAssault 2: Lone Wolf is a 2004 mech action game developed by Day 1 Studios and published by Microsoft Game Studios for the Xbox. Players pilot BattleMechs in a campaign and multiplayer battles.",
  summaryEs:
    "MechAssault 2: Lone Wolf es un juego de acción con mechs de 2004 desarrollado por Day 1 Studios y publicado por Microsoft Game Studios para Xbox. Los jugadores pilotan BattleMechs en campaña y multijugador.",
  notes:
    "Unofficial Windows port of the Xbox game with bot matches and a scenario editor. Requires your own disc.",
  notesEs:
    "Port no oficial para Windows del juego de Xbox con partidas contra bots y editor de escenarios. Requiere tu propio disco.",
  cover: {
    src: "https://openportsgames.com/covers/generated/mechassault-2-lone-wolf.svg",
    alt: "MechAssault 2: Lone Wolf (generated cover)",
    credit: "OpenPortsGames",
  },
};
