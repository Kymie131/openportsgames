import type { Port } from "@/lib/ports/schema";

export const marioKartWii3ds: Port = {
  schema: "port",
  id: "mario-kart-wii-3ds",
  title: "Mario Kart Wii (3DS)",
  game: "Mario Kart Wii",
  developers: ["MiniBandit"],
  publisher: "Nintendo",
  originalYear: 2008,
  portType: "source-port",
  genre: "racing",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["3ds"],
  status: "beta",
  release: { version: "0.7.0", date: "2026-11-09" },
  sources: ["https://github.com/MiniBandit/MKW-3DS"],
  license: { spdx: "NOASSERTION", note: "license not declared in the repository" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Wii"],
  downloads: [
    {
      label: "macOS",
      url: "https://github.com/MiniBandit/MKW-3DS/releases/download/v0.7.0/MKW-3DS-Builder-v0.7.0-macOS.zip",
      size: "6.2 MB",
    },
    {
      label: "Windows",
      url: "https://github.com/MiniBandit/MKW-3DS/releases/download/v0.7.0/MKW-3DS-Builder-v0.7.0-Windows.zip",
      size: "6.2 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Wii/master/Named_Snaps/Mario%20Kart%20Wii%20(USA).png",
      alt: "Mario Kart Wii gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/d/d6/Mario_Kart_Wii.png",
    alt: "Mario Kart Wii (box art)",
    credit: "Wikipedia",
  },
  summary: "Mario Kart Wii is a 2008 kart racing game developed and published by Nintendo for the Wii. It is the sixth installment in the Mario Kart series, and was released worldwide in April 2008. In Mario Kart Wii, the player takes control of one of 24 Mario series characters, who participate in races on 32 race tracks based on locations from the series while using specialized items to hinder their opponents or to gain advantages.",
  summaryEs: "Mario Kart Wii es un videojuego de carreras de karts desarrollado y distribuido por Nintendo para la Nintendo Wii. Es la sexta entrega de la serie Mario Kart y se lanzó en abril de 2008. Al igual que sus entregas anteriores, Mario Kart Wii incorpora personajes jugables de la serie Mario, que participan en carreras en 32 pistas diferentes utilizando elementos especializados para obstaculizar a los oponentes u obtener ventajas. El juego presenta múltiples modos de juego para un jugador y multijugador, incluida la pantalla dividida de dos a cuatro personas.",
  notes: "Mario Kart Wii (Nintendo, 2008) running on Nintendo 3DS through source port. Latest release: v0.5.2. You need your own copy of the game.",
  notesEs: "Mario Kart Wii (Nintendo, 2008) en Nintendo 3DS mediante port de código. Última release: v0.5.2. Necesitas tu propia copia del juego.",
};
