import type { Port } from "@/lib/ports/schema";

export const cps2Recomp: Port = {
  schema: "port",
  id: "cps2-recomp",
  title: "CPS-2 Recomp",
  game: "CPS-2 arcade collection",
  developers: ["tmcleroy"],
  publisher: "Capcom",
  originalYear: 1993,
  portType: "recompilation",
  genre: "fighting",
  openSource: true,
  originalGameLicense: "proprietary",
  kind: "tool",
  platforms: ["windows", "linux", "macos"],
  status: "beta",
  release: { version: "0.4.0-beta.3", date: "2026-10-19" },
  sources: ["https://github.com/tmcleroy/cps2recomp"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Arcade"],
  downloads: [
    {
      label: "macOS",
      url: "https://github.com/tmcleroy/cps2recomp/releases/download/v1.4.0/CPS2Recomp-macOS.zip",
      size: "246.9 MB",
    },
    {
      label: "Linux arm64",
      url: "https://github.com/tmcleroy/cps2recomp/releases/download/v1.4.0/CPS2Recomp-linux-arm64.tar.gz",
      size: "159.6 MB",
    },
    {
      label: "Linux x64",
      url: "https://github.com/tmcleroy/cps2recomp/releases/download/v1.4.0/CPS2Recomp-linux-x86_64.tar.gz",
      size: "159.5 MB",
    },
    {
      label: "Windows",
      url: "https://github.com/tmcleroy/cps2recomp/releases/download/v1.4.0/CPS2Recomp-windows-x64.zip",
      size: "117.5 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/tmcleroy/cps2recomp/HEAD/docs/screenshots/msh/model-viewer-psylocke.gif",
      alt: "CPS-2 arcade collection port screenshot",
      credit: "tmcleroy/cps2recomp",
    },
    {
      src: "https://raw.githubusercontent.com/tmcleroy/cps2recomp/HEAD/docs/screenshots/mvsc/input-history-timeline.gif",
      alt: "CPS-2 arcade collection port screenshot",
      credit: "tmcleroy/cps2recomp",
    },
  ],
  cover: {
    src: "https://openportsgames.com/covers/generated/cps-2-arcade-collection.svg",
    alt: "CPS-2 arcade collection (generated cover)",
    credit: "OpenPortsGames",
  },
  notes:
    "CPS-2 Recomp is a launcher of native PC ports for Capcom CPS-1 and CPS-2 arcade games, including Street Fighter Alpha 2. Bring your own ROM sets.",
  notesEs:
    "CPS-2 Recomp es un lanzador de ports nativos para PC de juegos de arcade CPS-1 y CPS-2 de Capcom, como Street Fighter Alpha 2. Aporta tus ROMs.",
  summary: "Recompilation toolkit for CPS-2 arcade boards that turns original ROM code into native builds.",
  summaryEs: "Kit de recompilación para placas arcade CPS-2 que convierte el código original de la ROM en compilaciones nativas.",
};
