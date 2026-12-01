import type { Port } from "@/lib/ports/schema";

export const kartpad: Port = {
  schema: "port",
  id: "kartpad",
  title: "KartPad (Mario Kart Wii)",
  game: "Mario Kart Wii",
  developers: ["chrissotraidis"],
  publisher: "Nintendo",
  originalYear: 2008,
  portType: "recompilation",
  genre: "racing",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["ios","android","macos"],
  status: "beta",
  release: { version: "0.8.10", date: "2026-11-09" },
  sources: ["https://github.com/chrissotraidis/kartpad"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Wii"],
  related: ["mario-kart-wii-android"],
  downloads: [
    {
      label: "Android",
      url: "https://github.com/chrissotraidis/kartpad/releases/download/v0.8.10/KartPad-v0.8.10-android.apk",
      size: "67.3 MB",
    },
    {
      label: "iOS",
      url: "https://github.com/chrissotraidis/kartpad/releases/download/v0.8.10/KartPad-v0.8.10-ios-for-padmint.ipa",
      size: "9.0 MB",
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
  notes: "Mario Kart Wii and Retro Rewind running natively on iPhone, iPad, Apple TV, Mac and Android. Built on the Wii decompilation work, not an emulator. Bring your own game. Latest release: v0.8.3.",
  notesEs: "Mario Kart Wii y Retro Rewind funcionando de forma nativa en iPhone, iPad, Apple TV, Mac y Android. Construido sobre el trabajo de decompilación de Wii, no es un emulador. Aporta tu propio juego. Última release: v0.8.3.",
};
