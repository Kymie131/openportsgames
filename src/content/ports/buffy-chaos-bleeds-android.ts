import type { Port } from "@/lib/ports/schema";

export const buffyChaosBleedsAndroid: Port = {
  schema: "port",
  id: "buffy-chaos-bleeds-android",
  title: "Buffy the Vampire Slayer: Chaos Bleeds (Android)",
  game: "Buffy the Vampire Slayer: Chaos Bleeds",
  developers: ["KaikoClanworth1"],
  publisher: "Vivendi Universal Games",
  originalYear: 2003,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["android", "windows"],
  status: "beta",
  release: { version: "1.0.3", date: "2026-11-16" },
  sources: ["https://github.com/KaikoClanworth1/buffy-chaos-bleeds-pc"],
  license: { spdx: "NOASSERTION", note: "no license file in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-22",
  originalSystems: ["Xbox"],
  summary: "Buffy the Vampire Slayer: Chaos Bleeds is a 2003 beat 'em up video game developed by Eurocom and published by Vivendi Universal Games for GameCube, PlayStation 2 and Xbox. It is the fourth game in the Buffy the Vampire Slayer franchise and the only multiplatform game. It was the first to allow players to control characters other than Buffy Summers and feature a fully developed multiplayer mode.",
  summaryEs: "Buffy the Vampire Slayer: Chaos Bleeds es un videojuego de acción y aventura en 2003.",
  downloads: [
    {
      label: "Android",
      url: "https://github.com/KaikoClanworth1/buffy-chaos-bleeds-pc/releases/download/v1.0.2/Buffy-Chaos-Bleeds-Android-v1.0.2.apk",
      size: "77.1 MB",
    },
    {
      label: "Windows",
      url: "https://github.com/KaikoClanworth1/buffy-chaos-bleeds-pc/releases/download/v1.0.2/Buffy-Chaos-Bleeds-PC-v1.0.2.zip",
      size: "31.2 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/KaikoClanworth1/buffy-chaos-bleeds-pc/HEAD/docs/screenshots/gameplay-1080p.jpg",
      alt: "Buffy the Vampire Slayer: Chaos Bleeds port screenshot",
      credit: "KaikoClanworth1/buffy-chaos-bleeds-pc",
    },
    {
      src: "https://raw.githubusercontent.com/KaikoClanworth1/buffy-chaos-bleeds-pc/HEAD/docs/screenshots/coop-join.jpg",
      alt: "Buffy the Vampire Slayer: Chaos Bleeds port screenshot",
      credit: "KaikoClanworth1/buffy-chaos-bleeds-pc",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Microsoft_-_Xbox/master/Named_Boxarts/Buffy%20the%20Vampire%20Slayer%20-%20Chaos%20Bleeds%20(USA).png",
    alt: "Buffy the Vampire Slayer: Chaos Bleeds (box art)",
    credit: "libretro",
  },
  notes: "Native port of Buffy the Vampire Slayer: Chaos Bleeds (Xbox) for Windows and Android. Bring your own disc.",
  notesEs: "Port nativo de Buffy the Vampire Slayer: Chaos Bleeds (Xbox) para Windows y Android. Aporta tu propio disco.",
};
