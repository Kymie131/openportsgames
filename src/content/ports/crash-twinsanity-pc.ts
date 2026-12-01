import type { Port } from "@/lib/ports/schema";

export const crashTwinsanityPc: Port = {
  schema: "port",
  id: "crash-twinsanity-pc",
  title: "Crash Twinsanity (PC)",
  game: "Crash Twinsanity",
  developers: ["GioPixelGH"],
  publisher: "Traveller's Tales",
  originalYear: 2004,
  portType: "recompilation",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "1.2.0", date: "2026-11-08" },
  sources: ["https://github.com/GioPixelGH/Crash-Twinsanity-Windows"],
  license: { spdx: "NOASSERTION", note: "license not declared in the repository" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation 2"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/GioPixelGH/Crash-Twinsanity-Windows/releases/download/v1.2.0/Crash-Twinsanity-Windows.zip",
      size: "14.3 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/GioPixelGH/Crash-Twinsanity-Windows/HEAD/docs/screenshots/autosave.jpg",
      alt: "Crash Twinsanity port screenshot",
      credit: "GioPixelGH/Crash-Twinsanity-Windows",
    },
    {
      src: "https://raw.githubusercontent.com/GioPixelGH/Crash-Twinsanity-Windows/HEAD/docs/screenshots/beach.jpg",
      alt: "Crash Twinsanity port screenshot",
      credit: "GioPixelGH/Crash-Twinsanity-Windows",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/e/e3/Crash_Twinsanity_North_American_PS2_cover.jpg",
    alt: "Crash Twinsanity (box art)",
    credit: "Wikipedia",
  },
  summary: "Crash Twinsanity is a 2004 platform game developed by Traveller's Tales Oxford Studio and published by Vivendi Universal Games for the PlayStation 2 and Xbox. It is the eleventh installment in the Crash Bandicoot series and the fifth game in the main series. The game's story takes place three years after the events of Crash Bandicoot: The Wrath of Cortex and follows the main protagonist and antagonist of the series, Crash Bandicoot and Doctor Neo Cortex, who must work together to stop the Evil Twins — a pair of interdimensional parrots — from destroying N. Sanity Island.",
  summaryEs: "Crash Twinsanity es un videojuego de plataformas desarrollado por Traveller's Tales y publicado por Vivendi Universal Games para PlayStation 2 y Xbox. Es la undécima entrega de la serie Crash Bandicoot y el quinto de la principal. La historia tiene lugar tres años después de los acontecimientos de Crash Bandicoot: la venganza de Cortex y sigue al protagonista y antagonista, Crash Bandicoot y Doctor Neo Cortex, quienes deben trabajar juntos para impedir que los Gemelos Malvados, un par de loros interdimensionales, destruyan la isla N. Sanity.",
  notes: "Crash Twinsanity (Traveller's Tales, 2004) running on Windows through static recompilation. Latest release: v1.0.9. You need your own copy of the game.",
  notesEs: "Crash Twinsanity (Traveller's Tales, 2004) en Windows mediante recompilación estática. Última release: v1.0.9. Necesitas tu propia copia del juego.",
};
