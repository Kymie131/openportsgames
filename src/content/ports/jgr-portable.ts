import type { Port } from "@/lib/ports/schema";

export const jgrPortable: Port = {
  schema: "port",
  id: "jgr-portable",
  title: "JGR Portable (Jet Grind Radio, PSP)",
  game: "Jet Set Radio",
  developers: ["beckerd"],
  publisher: "Sega",
  originalYear: 2000,
  portType: "source-port",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["psp"],
  status: "beta",
  release: { version: "1.0.2", date: "2026-10-16" },
  sources: ["https://github.com/beckerd/psp_jgr_portable"],
  license: { spdx: "NOASSERTION", note: "license not declared in the repository" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Dreamcast"],
  related: ["jet-set-radio-future-unleashed"],
  downloads: [
    {
      label: "Psp",
      url: "https://github.com/beckerd/psp_jgr_portable/releases/download/1.0.2/JGR_PORTABLE-1.0.2.zip",
      size: "3.2 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sega_-_Dreamcast/master/Named_Snaps/Jet%20Set%20Radio%20(Europe)%20(En%2CFr%2CDe%2CEs).png",
      alt: "Jet Set Radio gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/7/7b/Jetsetradiopalboxart.jpg",
    alt: "Jet Set Radio (box art)",
    credit: "Wikipedia",
  },
  summary: "Jet Set Radio is a action-adventure game.",
  summaryEs: "Jet Set Radio es un videojuego de acción y aventura.",
  notes: "JGR Portable is an unofficial native PSP port of Jet Grind Radio (Dreamcast, 2000) built through reverse engineering. The repository ships source code and conversion tools; the original game assets are not included. Latest release: 1.0.2.",
  notesEs: "JGR Portable es un port nativo no oficial para PSP de Jet Grind Radio (Dreamcast, 2000) hecho mediante ingeniería inversa. El repositorio incluye el código y las herramientas de conversión; los recursos del juego original no están incluidos. Última release: 1.0.2.",
};
