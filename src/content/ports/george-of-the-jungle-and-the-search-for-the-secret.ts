import type { Port } from "@/lib/ports/schema";

export const GeorgeOfTheJungleAndTheSearchForTheSecret: Port = {
  schema: "port",
  id: "george-of-the-jungle-and-the-search-for-the-secret",
  title: "George of the Jungle and the Search for the Secret",
  game: "George of the Jungle and the Search for the Secret",
  developers: ["2gifts"],
  publisher: "UTV Ignition Games",
  originalYear: 2008,
  portType: "decompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/2gifts/george-decomp"],
  license: { spdx: "NOASSERTION" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation 2"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/2gifts/george-decomp/releases/download/gcc29-windows-v1/gcc29-windows.zip",
      size: "4.2 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation_2/master/Named_Snaps/George%20of%20the%20Jungle%20and%20the%20Search%20for%20the%20Secret%20(USA).png",
      alt: "George of the Jungle and the Search for the Secret gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/d/d2/George_of_the_Jungle_and_the_Search_for_the_Secret_cover_art.png",
    alt: "George of the Jungle and the Search for the Secret (cover)",
    credit: "Wikipedia",
  },
  summary: "George of the Jungle and the Search for the Secret is a platform video game based on the animated television program George of the Jungle.",
  summaryEs: "George of the Jungle and the Search for the Secret es un videojuego de acción y aventura publicado por UTV Ignition Games en 2008.",
  notes:
    "Matching decompilation research for George of the Jungle and the Search for the Secret (USA, PS2).",
  notesEs:
    "Investigación de decompilación exacta de George of the Jungle and the Search for the Secret (USA, PS2).",
};
