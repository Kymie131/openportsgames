import type { Port } from "@/lib/ports/schema";

export const drommedharMgsReintegral: Port = {
  schema: "port",
  id: "drommedhar-mgs-reintegral",
  title: "Metal Gear Solid (mgs-reintegral)",
  game: "Metal Gear Solid",
  developers: ["Drommedhar"],
  publisher: "Konami",
  originalYear: 1998,
  portType: "source-port",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.3.0", date: "2026-10-15" },
  sources: ["https://github.com/Drommedhar/mgs-reintegral"],
  license: { spdx: "NOASSERTION" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["PlayStation"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/Drommedhar/mgs-reintegral/releases/download/v0.3.1/reintegral-0.3.1-windows-x86.zip",
      size: "15.5 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Metal%20Gear%20Solid%20(USA).png",
      alt: "Metal Gear Solid gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Sony%20-%20PlayStation/Named_Boxarts/Metal%20Gear%20Solid%20(Europe).png",
    alt: "Metal Gear Solid (box art)",
    credit: "Box art",
  },
  summary: "Metal Gear Solid is a 1998 action-adventure stealth game developed and published by Konami for the PlayStation. Directed, produced, and written by Hideo Kojima, the game is the third mainline installment in the Metal Gear series and serves as a sequel to the MSX2 game Metal Gear 2: Solid Snake (1990). The game's story follows Solid Snake, a former Special Forces operative who is pulled out of retirement by the U.S. government to infiltrate Shadow Moses, a nuclear weapons facility that has been taken over by rogue unit FOXHOUND, led by Liquid Snake.",
  summaryEs: "Metal Gear Solid es un videojuego de acción-aventura y sigilo de 1998 desarrollado por Konami Computer Entertainment Japan, publicado por Konami para la consola PlayStation y dirigido por Hideo Kojima. Fue lanzado el 3 de septiembre de 1998 en Japón, el 21 de octubre de 1998 en Norteamérica y el 26 de febrero de 1999 en Europa. El juego fue desarrollado y pensado únicamente para la consola Playstation, según la entrevista que dio Kojima a la Revista Famitsu en la celebración de los 20 años de Playstatión.",
  notes: "Metal Gear Solid: source port by Drommedhar for Windows. Bring your own copy of the game.",
  notesEs: "Metal Gear Solid: source port de Drommedhar para Windows. Aporta tu propia copia del juego.",
};
