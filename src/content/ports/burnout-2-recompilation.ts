import type { Port } from "@/lib/ports/schema";

export const burnout2Recompilation: Port = {
  schema: "port",
  id: "burnout-2-recompilation",
  title: "Burnout 2: Point of Impact Recompiled",
  game: "Burnout 2: Point of Impact",
  developers: ["timftw21"],
  publisher: "Acclaim Entertainment",
  originalYear: 2002,
  portType: "recompilation",
  genre: "racing",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "stable",
  release: { version: "1.17.5", date: "2026-12-16" },
  sources: ["https://github.com/timftw21/burnout2-recompilation"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-21",
  originalSystems: ["Xbox"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/timftw21/burnout2-recompilation/releases/download/v1.14/Installation.zip",
      size: "1.2 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/timftw21/burnout2-recompilation/HEAD/screenshots/airport-terminal.jpg",
      alt: "Burnout 2: Point of Impact port screenshot",
      credit: "timftw21/burnout2-recompilation",
    },
    {
      src: "https://raw.githubusercontent.com/timftw21/burnout2-recompilation/HEAD/screenshots/driving-lesson.jpg",
      alt: "Burnout 2: Point of Impact port screenshot",
      credit: "timftw21/burnout2-recompilation",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/2/2a/Burnout_2_-_Point_of_Impact.jpg",
    alt: "Burnout 2: Point of Impact (box art)",
    credit: "Wikipedia",
  },
  summary: "Burnout 2: Point of Impact is a 2002 racing video game developed by Criterion Games and published by Acclaim Entertainment for PlayStation 2, GameCube and Xbox. It is the sequel to the 2001 video game Burnout and the second title in the Burnout series. It was the last Burnout game to be released on the GameCube and the series would not see a release on a Nintendo platform until the release of Burnout Legends in 2005. The game also marked Acclaim's last entry in the Burnout series, as Acclaim would go bankrupt in 2004; the rest of the series would be published by Electronic Arts.",
  summaryEs: "Burnout 2: Point of Impact es la secuela de Burnout. Fue creado por Criterion Games y publicado por Acclaim. Lanzado en octubre de 2002 para la PlayStation 2 y más tarde lanzado para la Nintendo GameCube y la Xbox entre abril y mayo de 2003, respectivamente, además la versión de Xbox incluye nuevas características.",
  notes: "Static recompilation of Burnout 2: Point of Impact, including the Crash mode, running natively on Windows at 60 FPS. Requires your own game copy.",
  notesEs: "Recompilación estática de Burnout 2: Point of Impact, incluido el modo Crash, corriendo de forma nativa en Windows a 60 FPS. Requiere tu propia copia del juego.",
};
