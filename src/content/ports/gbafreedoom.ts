import type { Port } from "@/lib/ports/schema";

export const gbafreedoom: Port = {
  schema: "port",
  id: "gbafreedoom",
  title: "GBAFreeDoom",
  game: "Freedoom",
  developers: ["RetroGamer02"],
  publisher: "Freedoom project",
  originalYear: 2003,
  portType: "source-port",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "open",
  platforms: ["gba"],
  status: "beta",
  release: { version: null, date: null },
  sources: ["https://github.com/RetroGamer02/GBAFreeDoom"],
  license: { spdx: "GPL-2.0", note: "Doom engine GPL-2.0; Freedoom assets keep their own license" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["Other"],
  summary:
    "Freedoom is a free, open-content project that provides IWADs compatible with Doom engines. Its two campaigns, Phase 1 and Phase 2, replace Doom's art, sounds and levels with free assets.",
  summaryEs:
    "Freedoom es un proyecto libre de contenido abierto que ofrece IWADs compatibles con motores de Doom. Sus dos campañas, Phase 1 y Phase 2, sustituyen los gráficos, sonidos y niveles de Doom por recursos libres.",
  notes:
    "GBA port of Freedoom built on GBADoom/prBoom. It supports the Freedoom IWAD, keeps the Doom renderer and monster behaviour, and runs at roughly the same frame rates as the official GBA Doom ports. Complex maps drop to about 10 FPS.",
  notesEs:
    "Port para GBA de Freedoom basado en GBADoom/prBoom. Admite el IWAD de Freedoom, conserva el renderizador y el comportamiento de los monstruos de Doom, y rinde de forma parecida a los ports oficiales de Doom para GBA. Los mapas complejos bajan a unos 10 FPS.",
  cover: {
    src: "https://openportsgames.com/covers/generated/freedoom.svg",
    alt: "Freedoom (generated cover)",
    credit: "OpenPortsGames",
  },
};
