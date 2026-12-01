import type { Port } from "@/lib/ports/schema";

export const dora643: Port = {
  schema: "port",
  id: "dora64-3",
  title: "Dora64-3",  game: "Doraemon 3: Nobita no Machi SOS!",
  developers: ["citrongames"],  publisher: "Epoch",  originalYear: 2000,
  portType: "source-port",  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["android"],
  status: "beta",
  release: { version: "1.0.0", date: "2026-10-13" },
  sources: ["https://github.com/citrongames/Dora64-3"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,  originalSystems: ["Nintendo 64"],  summary: "Doraemon 3: Nobita no Machi SOS! is a 2000 action-adventure game developed and published by Epoch for the Nintendo 64. Nobita and Doraemon explore their town and use gadgets to solve a mystery threatening the neighborhood.",  summaryEs: "Doraemon 3: Nobita no Machi SOS! es un juego de acción y aventura de 2000 desarrollado y publicado por Epoch para Nintendo 64. Nobita y Doraemon recorren su ciudad y usan artilugios para resolver un misterio que amenaza el barrio.",  downloads: [
    {
      label: "Android",
      url: "https://github.com/citrongames/Dora64-3/releases/download/v1.0.0/Dora64-3-1.0.0-Android-arm64.zip",
      size: "8.8 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Snaps/Doraemon%203%20-%20Nobita%20no%20Machi%20SOS!%20(Japan).png",
      alt: "Doraemon 3: Nobita no Machi SOS! gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://openportsgames.com/covers/generated/doraemon-3-nobita-no-machi-sos.svg",
    alt: "Doraemon 3: Nobita no Machi SOS! (generated cover)",
    credit: "OpenPortsGames",
  },
  notes: "Doraemon 3: Nobita no Machi SOS! (Epoch, 2000) for Android (source port). Latest release: v1.0.0. Needs your own copy of the game.",
  notesEs: "Doraemon 3: Nobita no Machi SOS! (Epoch, 2000) para Android (port de código). Última release: v1.0.0. Necesita tu propia copia del juego.",
};
