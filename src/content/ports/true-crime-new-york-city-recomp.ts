import type { Port } from "@/lib/ports/schema";

export const trueCrimeNewYorkCityRecomp: Port = {
  schema: "port",
  id: "true-crime-new-york-city-recomp",
  title: "True Crime: New York City (Recomp)",
  game: "True Crime: New York City",
  developers: ["roz1077"],
  publisher: "Activision",
  originalYear: 2005,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux"],
  status: "beta",
  release: { version: "0.9.2-beta.6", date: "2026-12-01" },
  sources: ["https://github.com/roz1077/true-crime-new-york-city-recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["Xbox"],
  summary:
    "True Crime: New York City is a 2005 action-adventure game developed by Luxoflux and published by Activision. Detective Marcus Reed cleans up New York's criminal underworld.",
  summaryEs:
    "True Crime: New York City es un juego de acción y aventura de 2005 desarrollado por Luxoflux y publicado por Activision. El detective Marcus Reed limpia el bajo mundo criminal de Nueva York.",
  notes: "Beta Windows and Linux recompilation of the Xbox US/PAL version. Requires your own copy.",
  notesEs:
    "Recompilación beta para Windows y Linux de la versión Xbox US/PAL. Requiere tu propia copia.",
    cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/5/5f/True_Crime_-_New_York_City_Coverart.jpg",
    alt: "True Crime: New York City (box art)",
    credit: "Wikipedia",
  },
};
