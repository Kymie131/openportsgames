import type { Port } from "@/lib/ports/schema";

export const cosmoreAdvanceGba: Port = {
  schema: "port",
  id: "cosmore-advance-gba",
  title: "Cosmore Advance (GBA)",
  game: "Cosmo's Cosmic Adventure",
  developers: ["Berobloom"],
  publisher: "Apogee Software",
  originalYear: 1992,
  portType: "reimplementation",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["gba"],
  status: "beta",
  release: { version: null, date: null },
  sources: ["https://github.com/berobloom/cosmore-advance"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-11-25",
  originalSystems: ["MS-DOS"],
  summary:
    "Cosmo's Cosmic Adventure: Forbidden Planet is a side-scrolling platformer programmed by Todd Replogle and published by Apogee Software in 1992. Cosmo explores alien worlds, collecting bombs and power-ups across three episodes.",
  summaryEs:
    "Cosmo's Cosmic Adventure: Forbidden Planet es un plataformas de desplazamiento lateral programado por Todd Replogle y publicado por Apogee Software en 1992. Cosmo recorre mundos alienígenas recogiendo bombas y mejoras en tres episodios.",
  notes:
    "GBA fork of Cosmore, the source reconstruction of the DOS game. The port keeps the original game code and adds GBA video, audio, SRAM saves and menus; the ROM embeds the episode data, so only the shareware episode can be shared freely.",
  notesEs:
    "Fork para GBA de Cosmore, la reconstrucción del código fuente del juego de DOS. Mantiene el código original y añade vídeo, audio, guardado SRAM y menús de GBA; la ROM incluye los datos del episodio, así que solo el episodio shareware puede compartirse libremente.",
  cover: {
    src: "https://openportsgames.com/covers/generated/cosmo-s-cosmic-adventure.svg",
    alt: "Cosmo's Cosmic Adventure (generated cover)",
    credit: "OpenPortsGames",
  },
};
