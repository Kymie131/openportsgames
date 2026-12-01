import type { Port } from "@/lib/ports/schema";

export const mother3RecompAndroid: Port = {
  schema: "port",
  id: "mother-3-recomp-android",
  title: "MOTHER 3 Recompiled (PC/Android)",
  game: "MOTHER 3",
  developers: ["josiahg2502-glitch"],
  publisher: "Nintendo",
  originalYear: 2006,
  portType: "recompilation",
  genre: "rpg",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows","linux","android"],
  status: "beta",
  release: { version: "1.0.8", date: "2026-10-28" },
  sources: ["https://github.com/josiahg2502-glitch/Mother3Recomp"],
  license: { spdx: "NOASSERTION", note: "license not declared in the repository" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Game Boy Advance"],
  related: ["mother-3-recomp"],
  downloads: [
    {
      label: "Android",
      url: "https://github.com/josiahg2502-glitch/Mother3Recomp/releases/download/v1.0.8/Mother3Recomp-v1.0.8-android.apk",
      size: "49.5 MB",
    },
    {
      label: "Windows",
      url: "https://github.com/josiahg2502-glitch/Mother3Recomp/releases/download/v1.0.8/Mother3Recomp-v1.0.8-windows-x64.zip",
      size: "35.1 MB",
    },
    {
      label: "Linux",
      url: "https://github.com/josiahg2502-glitch/Mother3Recomp/releases/download/v1.0.8/Mother3Recomp-v1.0.8-linux-x86_64.tar.gz",
      size: "32.4 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/josiahg2502-glitch/Mother3Recomp/HEAD/docs/img/screenshot_gameplay.png",
      alt: "MOTHER 3 port screenshot",
      credit: "josiahg2502-glitch/Mother3Recomp",
    },
    {
      src: "https://raw.githubusercontent.com/josiahg2502-glitch/Mother3Recomp/HEAD/docs/img/screenshot_title.png",
      alt: "MOTHER 3 port screenshot",
      credit: "josiahg2502-glitch/Mother3Recomp",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/e/ee/Deluxe_package.jpg",
    alt: "MOTHER 3 (box art)",
    credit: "Wikipedia",
  },
  summary: "Mother 3 is a 2006 role-playing video game developed by Brownie Brown and HAL Laboratory and published by Nintendo for the Game Boy Advance. It is the third and final entry in the Mother series. The game follows Lucas, a young boy with psychic abilities, and a party of characters as they attempt to prevent a mysterious invading army from corrupting and destroying the world.",
  summaryEs: "Mother 3 es un videojuego del género RPG para Game Boy Advance, desarrollado por HAL Laboratory y Brownie Brown, publicado por Nintendo y lanzado sólo en Japón. Es el tercer y último juego en la serie de videojuegos Mother. Fue lanzado en Japón el 20 de abril del 2006. El juego sigue a Lucas, un joven con habilidades psíquicas, y a un grupo de personajes que intentan evitar que un misterioso ejército invasor corrompa y destruya el mundo.",
  notes: "MOTHER 3 (Game Boy Advance, 2006) for Windows, Linux and Android, with support for the fan translation patches. Bring your own ROM. Latest release: v1.0.6.",
  notesEs: "MOTHER 3 (Game Boy Advance, 2006) para Windows, Linux y Android, con soporte de los parches de traducción de los fans. Aporta tu propia ROM. Última release: v1.0.6.",
};
