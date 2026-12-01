import type { Port } from "@/lib/ports/schema";

export const wipeoutXlRecompNjh: Port = {
  schema: "port",
  id: "wipeout-xl-recomp-njh",
  title: "Wipeout XL",
  game: "Wipeout XL",
  developers: ["NJH-1001"],
  publisher: "Psygnosis",
  originalYear: 1996,
  portType: "recompilation",
  genre: "racing",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "alpha",
  release: { version: "0.2.0", date: "2026-10-23" },
  sources: ["https://github.com/NJH-1001/Wipeout2K97XL"],
  license: { spdx: "NOASSERTION", note: "license not declared in the repository" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation"],
  related: ["wipeout-xl-recomp"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/NJH-1001/Wipeout2K97XL/releases/download/v0.2.0/wipeoutxl-0.2.0-windows-x64.zip",
      size: "43.3 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Wipeout%20XL%20(USA).png",
      alt: "Wipeout XL gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Sony%20-%20PlayStation/Named_Boxarts/Wipeout%20XL%20(Japan,%20Asia).png",
    alt: "Wipeout XL (box art)",
    credit: "Box art",
  },
  summary: "Wipeout XL (Wipeout 2097) is a 1996 futuristic racing game developed by Psygnosis and published by Psygnosis for the PlayStation.",
  summaryEs: "Wipeout XL (Wipeout 2097) es un juego de carreras futurista de 1996 desarrollado y publicado por Psygnosis para PlayStation.",  notes: "Windows x64 setup kit for Wipeout XL (USA, SCUS-94351) with an OpenBIOS, configurable NeGcon dual sticks, optional widescreen and extra tracks. Bring your own disc. Latest release: v0.1.0.",
  notesEs: "Kit de instalación para Windows x64 de Wipeout XL (USA, SCUS-94351) con OpenBIOS, doble stick NeGcon configurable, panorámico opcional y pistas extra. Aporta tu propio disco. Última release: v0.1.0.",
};
