import type { Port } from "@/lib/ports/schema";

export const rayman3HdRecomp: Port = {
  schema: "port",
  id: "rayman-3-hd-recomp",
  title: "Rayman 3 HD (Recomp)",
  game: "Rayman 3 HD",
  developers: ["MysteriousAeon"],
  publisher: "Ubisoft",
  originalYear: 2012,
  portType: "recompilation",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "1.4.0", date: "2026-11-25" },
  sources: ["https://github.com/MysteriousAeon/rayman3-hd-recompiled"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["Xbox 360"],
  summary:
    "Rayman 3 HD is a 2012 remaster of Rayman 3: Hoodlum Havoc, developed and published by Ubisoft. Rayman fights the Hoodlums across platforming levels.",
  summaryEs:
    "Rayman 3 HD es una remasterización de 2012 de Rayman 3: Hoodlum Havoc, desarrollada y publicada por Ubisoft. Rayman lucha contra los Hoodlums en niveles de plataformas.",
  notes:
    "Native Windows recompilation of the Xbox 360 version with HD+ enhancements and Turkish localization. Requires your own copy.",
  notesEs:
    "Recompilación nativa para Windows de la versión de Xbox 360 con mejoras HD+ y localización al turco. Requiere tu propia copia.",
  cover: {
    src: "https://openportsgames.com/covers/generated/rayman-3-hd.svg",
    alt: "Rayman 3 HD (generated cover)",
    credit: "OpenPortsGames",
  },
};
