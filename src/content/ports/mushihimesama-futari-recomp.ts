import type { Port } from "@/lib/ports/schema";

export const mushihimesamaFutariRecomp: Port = {
  schema: "port",
  id: "mushihimesama-futari-recomp",
  title: "Mushihimesama Futari (Recomp)",
  game: "Mushihimesama Futari",
  developers: ["springah"],
  publisher: "Cave",
  originalYear: 2006,
  portType: "recompilation",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "macos"],
  status: "beta",
  release: { version: "1.5.15", date: "2026-12-16" },
  sources: ["https://github.com/springah/futari_recomp"],
  license: { spdx: "BSD-3-Clause" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["Arcade"],
  summary:
    "Mushihimesama Futari is a 2006 vertically scrolling bullet-hell shooter developed and published by Cave for arcades. It is a sequel to Mushihimesama.",
  summaryEs:
    "Mushihimesama Futari es un shooter bullet hell de desplazamiento vertical de 2006 desarrollado y publicado por Cave para arcades. Es la secuela de Mushihimesama.",
  notes:
    "Native Windows and macOS recompilation built on ReXGlue, with an optional Vulkan renderer. Requires your own copy.",
  notesEs:
    "Recompilación nativa para Windows y macOS basada en ReXGlue, con renderizador Vulkan opcional. Requiere tu propia copia.",
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/springah/futari_recomp/HEAD/screenshots/title.png",
      alt: "Mushihimesama Futari port screenshot",
      credit: "springah/futari_recomp",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/9/98/Mushihimesama_Futari_arcade_flyer.jpg",
    alt: "Mushihimesama Futari (box art)",
    credit: "Wikipedia",
  },
};
