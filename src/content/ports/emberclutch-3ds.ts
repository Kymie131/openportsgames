import type { Port } from "@/lib/ports/schema";

export const emberclutch3ds: Port = {
  schema: "port",
  id: "emberclutch-3ds",
  title: "Emberclutch (3DS)",
  game: "Emberclutch",
  developers: ["RedLynx101"],
  publisher: "RedLynx101",
  originalYear: 2026,
  portType: "source-port",
  genre: "rpg",
  openSource: true,
  originalGameLicense: "proprietary",
  category: "homebrew",
  platforms: ["3ds"],
  status: "beta",
  release: { version: "1.0.2", date: "2026-10-05" },
  sources: ["https://github.com/RedLynx101/emberclutch"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo 3DS"],
  summary: "Emberclutch is a 2026 homebrew role-playing game for the Nintendo 3DS, developed by RedLynx101.",
  summaryEs: "Emberclutch es un juego de rol casero de 2026 para Nintendo 3DS, desarrollado por RedLynx101.",  downloads: [
    {
      label: "3ds",
      url: "https://github.com/RedLynx101/emberclutch/releases/download/v1.0.2/emberclutch-1.0.2.zip",
      size: "98.0 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/RedLynx101/emberclutch/HEAD/docs/release/screenshots/battle.png",
      alt: "Emberclutch port screenshot",
      credit: "RedLynx101/emberclutch",
    },
    {
      src: "https://raw.githubusercontent.com/RedLynx101/emberclutch/HEAD/docs/release/screenshots/den.png",
      alt: "Emberclutch port screenshot",
      credit: "RedLynx101/emberclutch",
    },
  ],
  cover: {
    src: "https://openportsgames.com/covers/generated/emberclutch.svg",
    alt: "Emberclutch (generated cover)",
    credit: "OpenPortsGames",
  },
  notes: "Emberclutch (Homebrew, 2026) running on Nintendo 3DS through source port. Latest release: v1.0.2. You need your own copy of the game.",
  notesEs: "Emberclutch (Homebrew, 2026) en Nintendo 3DS mediante port de código. Última release: v1.0.2. Necesitas tu propia copia del juego.",
};
