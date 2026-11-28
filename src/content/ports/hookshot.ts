import type { Port } from "@/lib/ports/schema";

export const hookshot: Port = {
  "schema": "port",
  "id": "hookshot",
  "title": "Hookshot",
  "game": "The Legend of Zelda: Ocarina of Time",
  "developers": [
    "NotRexed"
  ],
  "publisher": "Nintendo",
  "originalYear": 2026,
  "portType": "recompilation",
  "genre": "action-adventure",
  "openSource": true,
  "originalGameLicense": "proprietary",
  "platforms": [
    "windows",
    "linux"
  ],
  "status": "beta",
  "release": { "version": "3.0.2", "date": "2026-11-21" },
  "sources": [
    "https://github.com/ItsNotRexed/Hookshot"
  ],
  "license": {
    "spdx": "GPL-3.0"
  },
  "verified": false,
  "sourceVerified": true,
  "addedAt": "2026-11-09",
  "originalSystems": [
    "Nintendo Switch 2"
  ],
  "summary": "The Legend of Zelda: Ocarina of Time is the Switch 2 remake of the 1998 Nintendo 64 classic. Link travels through time to stop Ganondorf and save Hyrule.",
  "summaryEs": "The Legend of Zelda: Ocarina of Time es el remake para Switch 2 del clásico de Nintendo 64 de 1998. Link viaja en el tiempo para detener a Ganondorf y salvar Hyrule.",
  "notes": "Native recompilation of the Ocarina of Time Nintendo Switch 2 remake for Windows and Linux. Hookshot builds the game from your own copy and adds mods, a save editor, FSR/DLSS frame generation and 200+ fixes. Latest release: v3.0.2; it is still beta and has open stuttering/build issues.",
  "notesEs": "Recompilación nativa del remake de Ocarina of Time para Nintendo Switch 2, para Windows y Linux. Hookshot compila el juego desde tu propia copia y añade mods, editor de guardado, generación de frames FSR/DLSS y más de 200 correcciones. Última release: v3.0.2; sigue en beta y tiene problemas abiertos de stuttering y compilación.",
  "features": [
    "Native Windows and Linux builds.",
    "Mods, save editor and debug menu.",
    "FSR 3.1 and DLSS frame generation.",
    "Builds from your own Switch 2 game copy; no game files included."
  ],
  "featuresEs": [
    "Builds nativas para Windows y Linux.",
    "Mods, editor de guardado y menú de depuración.",
    "Generación de frames con FSR 3.1 y DLSS.",
    "Compila desde tu propia copia de Switch 2; no incluye archivos del juego."
  ],
  "downloads": [
    {
      "label": "Windows",
      "url": "https://github.com/ItsNotRexed/Hookshot/releases/download/v3.0.2/HookshotBuilder.exe",
    },
    {
      "label": "Linux",
      "url": "https://github.com/ItsNotRexed/Hookshot/releases/download/v3.0.2/Hookshot-v3.0.2-x86_64.AppImage",
    },
  ],
  cover: {
    src: "https://openportsgames.com/covers/boxart/hookshot.jpg",
    alt: "The Legend of Zelda: Ocarina of Time (Nintendo Switch 2 box art)",
    credit: "Box art",
  },
};
