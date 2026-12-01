import type { Port } from "@/lib/ports/schema";

export const animalCrossingGcAndroid: Port = {
  schema: "port",
  id: "animal-crossing-gc-android",
  title: "Animal Crossing (Android)",
  game: "Animal Crossing",
  developers: ["zwaetschge"],
  publisher: "Nintendo",
  originalYear: 2001,
  portType: "recompilation",
  genre: "simulation",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["android"],
  status: "alpha",
  release: { version: "0.5.0", date: "2026-10-06" },
  sources: ["https://github.com/zwaetschge/ACGC-Android-Port"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["GameCube"],
  related: ["animal-crossing-pc-port"],
  aiDisclosure: {"source":"https://github.com/zwaetschge/ACGC-Android-Port","quote":"built with Z.ai, OpenAI Codex and Claude"},
  downloads: [
    {
      label: "Android",
      url: "https://github.com/zwaetschge/ACGC-Android-Port/releases/download/v0.5.0/ACGC-Android-v0.5.0.apk",
      size: "59.1 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_GameCube/master/Named_Snaps/Animal%20Crossing%20(USA).png",
      alt: "Animal Crossing gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Nintendo%20-%20GameCube/Named_Boxarts/Animal%20Crossing%20(USA).png",
    alt: "Animal Crossing (box art)",
    credit: "Box art",
  },
  summary: "Animal Crossing, known in Japan as Dōbutsu no Mori, is a social simulation game developed and published by Nintendo. It was first released in 2001 for the Nintendo 64 in Japan, followed by an enhanced port for the GameCube. The GameCube version was localized for North America, Australia, and Europe between 2002 and 2004. It is the first game in the Animal Crossing series.",
  summaryEs: "Animal Crossing, conocido en Japón como Dōbutsu no Mori en Japón, es un videojuego de simulador de vida desarrollado y publicado por Nintendo para la videoconsola Nintendo GameCube en el año 2001.",
  notes: "Android port of the Animal Crossing (GameCube) PC port. The README states it was built with Z.ai, OpenAI Codex and Claude. Bring your own disc. Latest release: v0.5.0.",
  notesEs: "Port para Android del port de PC de Animal Crossing (GameCube). El README indica que se construyó con Z.ai, OpenAI Codex y Claude. Aporta tu propio disco. Última release: v0.5.0.",
};
