import type { Port } from "@/lib/ports/schema";

export const medievilRecompBlacklabel: Port = {
  schema: "port",
  id: "medievil-recomp-blacklabel",
  title: "MediEvil Recomp (BlackLabelHQ)",
  game: "MediEvil",
  developers: ["BlackLabelHQ"],
  publisher: "Sony Computer Entertainment",
  originalYear: 1998,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows","linux","macos"],
  status: "alpha",
  release: { version: "1.0.3", date: "2026-11-02" },
  sources: ["https://github.com/BlackLabelHQ/MediEvilRecomp"],
  license: { spdx: "NOASSERTION", note: "license not declared in the repository" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation"],
  related: ["medievil-recomp","medievil-ii-recomp"],
  downloads: [
    {
      label: "Linux",
      url: "https://github.com/BlackLabelHQ/MediEvilRecomp/releases/download/v1.0.3/MediEvilRecomp-v1.0.3-linux-x64.tar.gz",
      size: "41.4 MB",
    },
    {
      label: "macOS x64",
      url: "https://github.com/BlackLabelHQ/MediEvilRecomp/releases/download/v1.0.3/MediEvilRecomp-v1.0.3-macos-x64.zip",
      size: "40.9 MB",
    },
    {
      label: "Windows x64",
      url: "https://github.com/BlackLabelHQ/MediEvilRecomp/releases/download/v1.0.3/MediEvilRecomp-v1.0.3-windows-x64.zip",
      size: "40.7 MB",
    },
    {
      label: "macOS arm64",
      url: "https://github.com/BlackLabelHQ/MediEvilRecomp/releases/download/v1.0.3/MediEvilRecomp-v1.0.3-macos-arm64.zip",
      size: "39.8 MB",
    },
    {
      label: "Windows arm64",
      url: "https://github.com/BlackLabelHQ/MediEvilRecomp/releases/download/v1.0.3/MediEvilRecomp-v1.0.3-windows-arm64.zip",
      size: "39.3 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/MediEvil%20(USA).png",
      alt: "MediEvil gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/d/d3/Medievil_cover.jpg",
    alt: "MediEvil (box art)",
    credit: "Wikipedia",
  },
  summary: "MediEvil is a 1998 action-adventure game developed and published by Sony Computer Entertainment for the PlayStation. The game is set in the medieval Kingdom of Gallowmere and centers around the charlatan protagonist, Sir Daniel Fortesque, as he makes an attempt to stop antagonist Zarok's invasion of the kingdom whilst simultaneously redeeming himself.",
  summaryEs: "MediEvil es un videojuego de acción-aventura del género hack and slash desarrollado por SCE Studio Cambridge y publicado por Sony Computer Entertainment para la PlayStation. El juego está ambientado en el reino medieval de Gallowmere y se centra en el protagonista del charlatán, Sir Daniel Fortesque, que intenta detener la invasión del reino por parte del antagonista Zarok mientras se redime a sí mismo.",
  notes: "Static recompilation of the USA PlayStation release of MediEvil by the BlackLabelHQ team. Open beta: some features are still incomplete. The README states the code is written by hand with no AI involvement. Release v0.2b ships Windows, Linux and macOS builds.",
  notesEs: "Recompilación estática de la versión USA de PlayStation de MediEvil por el equipo BlackLabelHQ. Beta abierta: algunas funciones aún están incompletas. El README afirma que el código está escrito a mano sin intervención de IA. La release v0.2b publica builds para Windows, Linux y macOS.",
};
