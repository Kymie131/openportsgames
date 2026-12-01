import type { Port } from "@/lib/ports/schema";

export const roadTripAndroid: Port = {
  schema: "port",
  id: "road-trip-android",
  title: "Road Trip (Android)",
  game: "Road Trip",
  developers: ["silentsudin"],
  publisher: "Takara",
  originalYear: 2002,
  portType: "recompilation",
  genre: "racing",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["android", "macos"],
  status: "beta",
  release: { version: "0.2.3", date: "2026-10-11" },
  sources: ["https://github.com/silentsudin/RoadTripAdventure-recomp"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-22",
  originalSystems: ["PlayStation 2"],
  summary: "Road Trip is a racing game in 2022.",
  summaryEs: "Road Trip es un videojuego de carreras en 2022.",
  downloads: [
    {
      label: "Android",
      url: "https://github.com/silentsudin/RoadTripAdventure-recomp/releases/download/v0.2.3/RoadTripRecomp-0.2.3-Android-arm64.apk",
      size: "49.8 MB",
    },
    {
      label: "macOS",
      url: "https://github.com/silentsudin/RoadTripAdventure-recomp/releases/download/v0.2.3/RoadTripRecomp-0.2.3-macOS.dmg",
      size: "9.7 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/silentsudin/RoadTripAdventure-recomp/HEAD/docs/screenshots/q-factory.jpg",
      alt: "Road Trip port screenshot",
      credit: "silentsudin/RoadTripAdventure-recomp",
    },
    {
      src: "https://raw.githubusercontent.com/silentsudin/RoadTripAdventure-recomp/HEAD/docs/screenshots/quick-race.jpg",
      alt: "Road Trip port screenshot",
      credit: "silentsudin/RoadTripAdventure-recomp",
    },
  ],
  cover: {
    src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1998390/header.jpg?t=1653589274",
    alt: "Road Trip (Steam header)",
    credit: "Steam",
  },
  notes: "Static recompilation of Road Trip (Choro Q HG 2) for Android and macOS, built from your own disc, with HD texture packs and a second-screen map.",
  notesEs: "Recompilación estática de Road Trip (Choro Q HG 2) para Android y macOS, construida desde tu propio disco, con packs de texturas HD y mapa en segunda pantalla.",
};
