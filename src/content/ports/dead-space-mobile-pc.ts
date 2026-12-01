import type { Port } from "@/lib/ports/schema";

export const deadSpaceMobilePc: Port = {
  schema: "port",
  id: "dead-space-mobile-pc",
  title: "Dead Space Mobile (PC)",
  game: "Dead Space",
  developers: ["UndeadObvlivion"],
  publisher: "Electronic Arts",
  originalYear: 2011,
  portType: "runtime-port",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux"],
  status: "beta",
  release: { version: "1.0.0", date: "2026-10-11" },
  sources: ["https://github.com/UndeadObvlivion/dead-space-mobile-pc"],
  license: { spdx: "NOASSERTION", note: "license not declared in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["Mobile"],
  summary:
    "Dead Space is a 2011 mobile survival-horror shooter developed by IronMonkey Studios and published by Electronic Arts. It is a prequel set before the events of the original Dead Space.",
  summaryEs:
    "Dead Space es un shooter de terror y supervivencia de 2011 para móviles desarrollado por IronMonkey Studios y publicado por Electronic Arts. Es una precuela ambientada antes de los eventos del Dead Space original.",
  notes:
    "Native PC port of the 2011 Android game. The original 32-bit ARM code runs on the dynarmic JIT while Android libraries, OpenGL ES and audio are reimplemented with SDL2. Adds mouse/keyboard and controller support, a new renderer, texture packs and higher frame rates. Requires your own APK.",
  notesEs:
    "Port nativo para PC del juego de Android de 2011. El código ARM de 32 bits original se ejecuta en el JIT dynarmic mientras las librerías de Android, OpenGL ES y el audio se reimplementan con SDL2. Añade teclado/ratón y mando, un renderizador nuevo, packs de texturas y más FPS. Requiere tu propio APK.",
  cover: {
    src: "https://openportsgames.com/covers/generated/dead-space.svg",
    alt: "Dead Space (generated cover)",
    credit: "OpenPortsGames",
  },
};
