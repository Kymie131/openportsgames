import type { Port } from "@/lib/ports/schema";

export const dr89TimeCrisisVr: Port = {
  schema: "port",
  id: "dr-89-time-crisis-vr",
  title: "Time Crisis (Time Crisis VR)",
  game: "Time Crisis",
  developers: ["DR-89"],
  publisher: "Namco",
  originalYear: 1997,
  portType: "decompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.9.4", date: "2026-10-20" },
  sources: ["https://github.com/DR-89/time-crisis-vr"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["Arcade"],
  summary: "Time Crisis is a 1995 light-gun shooter video game developed and published by Namco for arcades. The first installment in the Time Crisis series, the game differentiated itself from other light-gun shooters of the time by incorporating a pedal that controls when the player character takes cover to reload and avoid enemy fire. Players have a limited amount of time to clear each section by defeating enemies.",
  summaryEs: "Time Crisis es un Videojuego de disparos disponible al principio en salas con máquinas recreativas y posteriormente para la consola PlayStation y teléfonos móviles. Debutó en 1997 y en los años siguientes han ido apareciendo en máquinas recreativas tres secuelas y tres spin-off.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/DR-89/time-crisis-vr/releases/download/v0.9.4/TimeCrisisVR-v0.9.4-windows-x64.zip",
      size: "23.9 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/DR-89/time-crisis-vr/HEAD/docs/images/gameplay.png",
      alt: "Time Crisis port screenshot",
      credit: "DR-89/time-crisis-vr",
    },
  ],
  cover: {
    src: "https://openportsgames.com/covers/generated/time-crisis.svg",
    alt: "Time Crisis (generated cover)",
    credit: "OpenPortsGames",
  },
  notes: "Time Crisis: decompilation by DR-89 for Windows. Bring your own copy of the game.",
  notesEs: "Time Crisis: decompilación de DR-89 para Windows. Aporta tu propia copia del juego.",
};
