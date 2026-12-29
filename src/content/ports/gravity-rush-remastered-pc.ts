import type { Port } from "@/lib/ports/schema";

export const gravityRushRemasteredPc: Port = {
  schema: "port",
  id: "gravity-rush-remastered-pc",
  title: "Gravity Rush Remastered (PC)",
  game: "Gravity Rush Remastered",
  developers: ["LucaPazienza"],
  publisher: "SIE Japan Studio",
  originalYear: 2015,
  portType: "runtime-port",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.1.15", date: "2026-11-06" },
  sources: ["https://github.com/LucaPazienza/gravityrush_pc"],
  license: { spdx: "GPL-2.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation 4"],
  summary: "Gravity Rush Remastered is a 2015 action-adventure game developed by SIE Japan Studio and Bluepoint Games and published by Sony Computer Entertainment for PlayStation 4. It follows Kat, a young woman who can manipulate gravity, as she protects the floating city of Hekseville.",
  summaryEs: "Gravity Rush Remastered es un videojuego de acción y aventura de 2015 desarrollado por SIE Japan Studio y Bluepoint Games y publicado por Sony Computer Entertainment para PlayStation 4. Sigue a Kat, una joven capaz de manipular la gravedad, mientras protege la ciudad flotante de Hekseville.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/LucaPazienza/gravityrush_pc/releases/download/v0.1.15/GravityRush-PC-0.1.15-Windows.zip",
      size: "107.0 MB",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation_4/master/Named_Boxarts/Gravity%20Rush%20Remastered%20(Europe).png",
    alt: "Gravity Rush Remastered (box art)",
    credit: "libretro",
  },
  notes: "Gravity Rush Remastered (SIE Japan Studio, 2015) running natively on Windows. You need your own PS4 copy of Gravity Rush Remastered.",
  notesEs: "Gravity Rush Remastered (SIE Japan Studio, 2015) en Windows de forma nativa. Necesitas tu propia copia de PS4 de Gravity Rush Remastered.",
};
