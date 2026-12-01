import type { Port } from "@/lib/ports/schema";

export const sonicTheHedgehogGba: Port = {
  schema: "port",
  id: "sonic-the-hedgehog-gba",
  title: "Sonic the Hedgehog (GBA)",
  game: "Sonic the Hedgehog",
  developers: ["Florian Brönnimann"],
  publisher: "Sega",
  originalYear: 1991,
  portType: "reimplementation",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["gba"],
  status: "stable",
  release: { version: null, date: null },
  sources: ["https://www.mobile-dev.ch/"],
  license: { spdx: "NOASSERTION", note: "source released; no SPDX license declared" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["Sega Mega Drive / Genesis"],
  summary:
    "Sonic the Hedgehog is a 1991 platformer developed by Sonic Team and published by Sega for the Mega Drive. Sonic races through Green Hill Zone to stop Dr. Robotnik's animal-capsule scheme.",
  summaryEs:
    "Sonic the Hedgehog es un plataformas de 1991 desarrollado por Sonic Team y publicado por Sega para Mega Drive. Sonic recorre Green Hill Zone para detener el plan de cápsulas de animales del Dr. Robotnik.",
  notes:
    "GBA homebrew remake of Sonic the Hedgehog with two zones and the Sonic Development Kit, which lets users add levels, objects and behaviors without touching the engine. The final build includes English and French versions.",
  notesEs:
    "Remake homebrew para GBA de Sonic the Hedgehog con dos zonas y el Sonic Development Kit, que permite añadir niveles, objetos y comportamientos sin tocar el motor. La build final incluye versiones en inglés y francés.",
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sega_-_Mega_Drive_-_Genesis/master/Named_Snaps/Sonic%20The%20Hedgehog%20(World)%20(Sonic%20Mega%20Collection).png",
      alt: "Sonic the Hedgehog gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://openportsgames.com/covers/generated/sonic-the-hedgehog.svg",
    alt: "Sonic the Hedgehog (generated cover)",
    credit: "OpenPortsGames",
  },
};
