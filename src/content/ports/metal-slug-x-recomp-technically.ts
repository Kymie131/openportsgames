import type { Port } from "@/lib/ports/schema";

export const metalSlugXRecompTechnically: Port = {
  schema: "port",
  id: "metal-slug-x-recomp-technically",
  title: "Metal Slug X Recomp (TechnicallyComputers)",
  game: "Metal Slug X",
  developers: ["TechnicallyComputers"],
  publisher: "SNK",
  originalYear: 1999,
  portType: "recompilation",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "alpha",
  release: { version: "0.1.21", date: "2026-10-01" },
  sources: ["https://github.com/TechnicallyComputers/Metal-Slug-X-Recomp"],
  license: { spdx: "NOASSERTION", note: "license not declared in the repository" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation"],
  related: ["metal-slug-x-recomp"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/TechnicallyComputers/Metal-Slug-X-Recomp/releases/download/v0.1.21/msx-0.1.21-windows-x64.zip",
      size: "29.9 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Metal%20Slug%20X%20(USA).png",
      alt: "Metal Slug X gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://cdn.cloudflare.steamstatic.com/steam/apps/312610/header.jpg",
    alt: "Metal Slug X (cover art)",
    credit: "Steam",
  },
  summary: "Metal Slug 2 is a 1998 run and gun video game developed and published by SNK for the Neo Geo arcade and home platforms. It is the second installment in the Metal Slug series and the first to not be developed by Nazca Corporation, who developed the 1996 game Metal Slug, as they were acquired and absorbed into SNK. The original version of the game had extensive slowdown and performance issues, eventually leading SNK to release a modified version in 1999, titled Metal Slug X: Super Vehicle-001 (メタルスラッグX).",
  summaryEs: "Metal Slug X es un videojuego que forma parte de la saga Metal Slug. Fue estrenado para la consola Neo-Geo el 27 de mayo de 1999, y para PlayStation el 25 de enero de 2001. También forma parte del Metal Slug Anthology para la Wii, PlayStation 2 y PlayStation Portable. Metal Slug X es un spin-off de la versión Metal Slug 2 con nuevas características y remasterizado, logrando un éxito mayor.",
  notes: "Metal Slug X (PlayStation, 1999) made with PSXRecomp, part of the R.A.I.D. community. Bring your own disc. Latest release: v0.1.21.",
  notesEs: "Metal Slug X (PlayStation, 1999) hecho con PSXRecomp, parte de la comunidad R.A.I.D. Aporta tu propio disco. Última release: v0.1.21.",
};
