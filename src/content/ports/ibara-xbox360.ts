import type { Port } from "@/lib/ports/schema";

export const ibaraXbox360: Port = {
  schema: "port",
  id: "ibara-xbox360",
  title: "Ibara (Xbox 360)",
  game: "Ibara",
  developers: ["PaulAtreides67"],
  publisher: "Cave",
  originalYear: 2005,
  portType: "recompilation",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["xbox360"],
  status: "beta",
  release: { version: "1.06", date: "2026-11-27" },
  sources: ["https://github.com/PaulAtreides67/ibara360"],
  license: { spdx: "NOASSERTION", note: "license not declared in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["Arcade"],
  summary:
    "Ibara is a 2005 vertically scrolling shooter developed and published by Cave for arcades. It is a spin-off of the Battle Garegga series, known for its rank system and dense bullet patterns.",
  summaryEs:
    "Ibara es un shooter de desplazamiento vertical de 2005 desarrollado y publicado por Cave para arcades. Es un spin-off de la serie Battle Garegga, conocido por su sistema de rango y sus densos patrones de balas.",
  notes:
    "Port for RGH/JTAG Xbox 360 that recompiles the arcade game and also includes Ibara Kuro: Black Label and the PS2 Arrange mode. It reproduces arcade slowdown and adds save states, replays, training, autofire, achievements and a launcher. Requires a PS2 ISO for assets.",
  notesEs:
    "Port para Xbox 360 con RGH/JTAG que recompila el juego de arcade e incluye también Ibara Kuro: Black Label y el modo Arrange de PS2. Reproduce el slowdown arcade y añade save states, repeticiones, entrenamiento, autofire, logros y un launcher. Requiere un ISO de PS2 para los recursos.",
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/PaulAtreides67/ibara360/HEAD/docs/screenshots/arrange.jpg",
      alt: "Ibara port screenshot",
      credit: "PaulAtreides67/ibara360",
    },
    {
      src: "https://raw.githubusercontent.com/PaulAtreides67/ibara360/HEAD/docs/screenshots/arrange_title.jpg",
      alt: "Ibara port screenshot",
      credit: "PaulAtreides67/ibara360",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/FBNeo_-_Arcade_Games/master/Named_Boxarts/Ibara%20(2005_03_22%20MASTER%20VER..).png",
    alt: "Ibara (box art)",
    credit: "libretro",
  },
};
