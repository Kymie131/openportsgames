import type { Port } from "@/lib/ports/schema";

export const apeEscapeRecomp: Port = {
  schema: "port",
  id: "ape-escape-recomp",
  title: "ApeEscapeRecomp",
  game: "Ape Escape",
  developers: ["mstan"],
  publisher: "Sony Computer Entertainment",
  originalYear: 1999,
  portType: "recompilation",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "beta",
  release: { version: "0.5.11", date: "2026-11-22" },
  sources: ["https://github.com/mstan/ApeEscapeRecomp"],
  license: { spdx: "PolyForm-Noncommercial-1.0.0", note: "PolyForm Noncommercial 1.0.0" },
  verified: false,
  originalSystems: ["PlayStation"],
  summary: "Ape Escape is a series of video games developed primarily by Japan Studio and published and owned by Sony Interactive Entertainment. The series incorporates ape-related humour, unique gameplay, and a wide variety of pop culture references. The first game in the series is the first to require the DualShock or Dual Analog controller to play.",
  summaryEs: "Ape Escape es un videojuego de plataformas.",
  notes:
    "Static recompilation of Ape Escape (USA, SCUS-94423) with PSXRecomp. The releases precompile 47 disc overlays and two minigames; two archive members remain unresolved.",
  notesEs:
    "Recompilación estática de Ape Escape (USA, SCUS-94423) con PSXRecomp. Las releases precompilan 47 overlays del disco y dos minijuegos; quedan dos miembros de archivo sin resolver.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/mstan/ApeEscapeRecomp/releases/download/v0.5.7/ApeEscapeRecomp-v0.5.7-windows-x64.zip",
      size: "44.5 MB",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Boxarts/Ape%20Escape%20(USA).png",
    alt: "Ape Escape (box art)",
    credit: "Box art",
  },
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Ape%20Escape%20(USA).png",
      alt: "Ape Escape (screenshot)",
      credit: "Libretro",
    },
  ],
};
