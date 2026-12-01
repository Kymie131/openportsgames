import type { Port } from "@/lib/ports/schema";

export const RatchetDeadlocked: Port = {
  schema: "port",
  id: "ratchet-deadlocked",
  title: "Ratchet: Deadlocked",
  game: "Ratchet: Deadlocked",
  developers: ["OpenRAC"],
  publisher: "Sony Interactive Entertainment",
  originalYear: 2005,
  portType: "decompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/OpenRAC/rac-deadlocked-decomp"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation 2"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation_2/master/Named_Snaps/Ratchet%20-%20Deadlocked%20(USA)%20(En%2CFr%2CEs).png",
      alt: "Ratchet: Deadlocked gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Sony%20-%20PlayStation%202/Named_Boxarts/Ratchet%20-%20Deadlocked%20(USA)%20(En,Fr,Es).png",
    alt: "Ratchet: Deadlocked (box art)",
    credit: "Box art",
  },
  summary: "Ratchet: Deadlocked is a 2005 third-person shooter platform video game developed by Insomniac Games and published by Sony Computer Entertainment for the PlayStation 2. It is the fourth installment of the Ratchet & Clank series. The game's story begins as Ratchet, Clank, and Al are abducted and forced to compete in \"DreadZone\", a violent game show in which heroes are forced to kill each other. Ratchet is given a \"DeadLock\" collar, which will explode if he becomes uncooperative or boring. The three must find a way to deactivate the collars and free the other heroes being held prisoner.",
  summaryEs: "Ratchet: Deadlocked es un videojuego de plataformas de disparos en tercera persona de 2005 desarrollado por Insomniac Games y publicado por Sony Computer Entertainment para PlayStation 2. Es la cuarta entrega de la serie Ratchet & Clank. La historia del juego comienza cuando Ratchet, Clank y Al son secuestrados y obligados a competir en \"DreadZone\", un violento programa de juegos donde los héroes se ven forzados a matarse entre sí. A Ratchet le colocan un collar de bloqueo que explotará si se muestra poco cooperativo o aburrido.",
  notes: "Matching decompilation of Ratchet: Deadlocked (2005, PS2).",
  notesEs: "Decompilación que coincide de Ratchet: Deadlocked (2005, PS2).",
};
