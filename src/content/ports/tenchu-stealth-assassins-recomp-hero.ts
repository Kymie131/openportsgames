import type { Port } from "@/lib/ports/schema";

export const tenchuStealthAssassinsRecompHero: Port = {
  schema: "port",
  id: "tenchu-stealth-assassins-recomp-hero",
  title: "Tenchu: Stealth Assassins Recomp (Heromachine)",
  game: "Tenchu: Stealth Assassins",
  developers: ["Heromachine"],
  publisher: "Sony Computer Entertainment",
  originalYear: 1998,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "alpha",
  release: { version: "0.1.0", date: "2026-08-24" },
  sources: ["https://github.com/Heromachine/Tenchu-SA-Recomp"],
  license: { spdx: "NOASSERTION", note: "license not declared in the repository" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation"],
  related: ["tenchu-stealth-assassins-recomp"],
  downloads: [
    {
      label: "Linux x64",
      url: "https://github.com/Heromachine/Tenchu-SA-Recomp/releases/download/v0.1.0/TenchuSARecomp-v0.1.0-linux-x64.zip",
      size: "46.1 MB",
    },
    {
      label: "Linux x64",
      url: "https://github.com/Heromachine/Tenchu-SA-Recomp/releases/download/v0.1.0/TenchuSARecomp-v0.1.0-x86_64.AppImage",
      size: "41.2 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Tenchu%20-%20Stealth%20Assassins%20(USA).png",
      alt: "Tenchu: Stealth Assassins gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/6/6f/Tenchu_Stealth_Assassins.jpg",
    alt: "Tenchu: Stealth Assassins (box art)",
    credit: "Wikipedia",
  },
  summary: "Tenchu: Stealth Assassins is a 1998 stealth video game, developed by Acquire and published by Sony Music Entertainment Japan for the PlayStation. It is the first installment in the Tenchu series, with Activision releasing the game outside Japan. Following Rikimaru and Ayame of the Azuma ninja clan as they complete missions for their employer Lord Gohda in Sengoku-era Japan, the gameplay involves the player guiding their chosen character through missions. With the aim to being undetected while either avoiding or quietly killing enemies.",
  summaryEs: "Tenchu: Stealth Assassins es un videojuego de sigilo desarrollado por Acquire y publicado por Sony Music y Activision el 26 de febrero de 1998 en Japón, el 31 de agosto de 1998 en Estados Unidos y posteriormente en Europa para las plataformas PlayStation, PlayStation 2, XBox, XBox 360, PlayStation Portable y Nintendo DS. El jugador ejerce el papel de un ninja, a lo largo de 10 pantallas, donde en cada una de ellas deberá cumplir una misión. En esta primera versión de la saga Tenchu están disponibles dos personajes, Rikimaru y Ayame, a las órdenes de su maestro, Lord Gohda.",
  notes: "Static recompilation of Tenchu: Stealth Assassins (PlayStation, 1998) to C#. It ships the tool, not the game: bring your own disc. Latest release: v0.1.0.",
  notesEs: "Recompilación estática de Tenchu: Stealth Assassins (PlayStation, 1998) a C#. Publica la herramienta, no el juego: aporta tu propio disco. Última release: v0.1.0.",
};
