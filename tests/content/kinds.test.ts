import { describe, expect, it } from "vitest";
import { getGamePorts, getPortCount, getPorts, getToolPorts } from "@/lib/ports";
import { portKind } from "@/lib/ports/schema";

/** Entries that are system software rather than games. */
const SYSTEM_IDS = ["wii-menu", "xbox-360-kernel", "forecast-channel", "nxe-dashboard-9199", "ps2-osdsys"];
/** Utility / non-game entries classified as tools. */
const TOOL_IDS = [
  "amethyst-android",
  "ares",
  "awesome-open-source-games",
  "hagi",
  "psy-q-decomp",
  "rerac-launcher",
  "classic-core-engines",
  "cps2-recomp",
  "rotating-art-launcher",
  "knossosnet",
  "zalithlauncher2",
  "fold-craft-launcher",
  "mojo-launcher",
  "pojavlauncher",
  "sts2-mobile-launcher",
  "openbor-android",
  "prxshot-psp-screenshot-plugin",
  "psp-killswitch-plugin",
  "mschange-psp-plugin",
  "missyhud-psp-plugin",
  "gpsemu-psp-plugin",
  "pspsysmon-psp-plugin",
  "pspwave-xmb-wave-editor",
  "psp5-game-launcher-for-psp",
  "storestation-psp-apps-and-plugins-store",
  "ark-plugin-converter",
  "sandstone-engine-psp-game-engine",
  "pocket-game-maker-psp-engine",
  "fpkgi-package-manager",
  "vitagrafix-ps-vita-plugin",
  "vita-udcd-uvc-ps-vita-plugin",
  "psvita-storagemgr-plugin",
  "ds4vita-ps-vita-plugin",
  "rincheat-ps-vita-plugin",
  "vitabright-ps-vita-plugin",
  "gohanmem-ps-vita-cheat-plugin",
  "vita-nearest-neighbour-plugin",
  "8bitvita-ps-vita-plugin",
  "vita-recorder-ps-vita-plugin",
  "eqvita-ps-vita-audio-plugin",
  "ps4-link-controls-ps-vita-plugin",
  "gr544p-ps-vita-plugin",
  "ps-vita-usb-audio-midi-plugin",
  "controlmole-3ds-plugin",
  "miichanic-luma3ds-plugin",
  "minecraft-3ds-megapack-plugin-3ds",
  "ctrcomposer-3ds-plugin-framework",
  "luma3ds-plugin-loader-script-3ds",
  "luma3ds-plugin-loader-3ds",
  "papaya-hud-wii-u-aroma-plugin",
  "tcpgecko-aroma-wii-u-plugin",
  "justgetmiionline-wii-u-aroma-plugin",
  "riibootmii-wii-u-aroma-plugin",
  "vino-config-patcher-wii-u-aroma-plugin",
  "wiiredx-wii-u-aroma-plugin",
  "switchpresence-switch-sysmodule",
  "switchpresence-rewritten-switch-sysmodule",
  "pngshot-switch-sysmodule",
  "key2con-switch-sysmodule",
  "nx-screenuploader-switch-sysmodule",
  "tailscale-nx-switch-sysmodule",
  "sysdvr-uvc-capture-switch-sysmodule",
  "nx-gamehide-switch-sysmodule",
  "omega-engine",
  "permafrost-engine",
  "q2tools-220",
  "idtech4a-harmattan-edition",
  "alexbeavs-ps1-recomps-psxrecomp-ports",
  "bananza-native",
  "horizon-nx2",
  "barrett",
  "chocolate-quake",
  "dxx-redux",
  "edge-classic",
  "glkeeper",
  "lilium-voyager",
  "madnesspatch",
  "mc2",
  "mint-arena",
  "nearchuckle",
  "ophd",
  "playstunts",
  "pqmarine-underworldrevisited",
  "prince-monogame",
  "q2rtxperimental",
  "quake3e",
  "quakeforge",
  "romanovs-vengeance",
  "serioussamclassic-vk",
  "speed-academy",
  "thinker",
  "tyrquake",
  "underworld-exhumed",
  "vera20k",
  "mwcc",
  "need-for-speed-1-6",
  "the-great-escape-in-c",
  "ds-protect",
  "jfwhaven",
  "kroplabeskidu-flipendo",
  "pokerogue-app",
  "unity-underground",
  "vorpalfix",
  "nx2android",
  "droidplay-core",
  "nx2androidx",
  "ioquake3-wiiu",
  "fifa-street-restreet-mod-switcher",
  "fire-emblem-the-sacred-stones-fe8-extended-frontend",
  "super-mario-all-stars-smas-launcher",
  "super-metroid-launcher",
  "top-spin-4-launcher",
  "zelda-3-launcher",
  "orre-launcher",
  "bloodborne-bloodborne-android-rebuild-tool",
  "sega-rally-championship-emulation-wrapper",
  "midnight-club-los-angeles-remix-online",
  "ratchet-clank-rac-rs-multiplayer",
  "ucmr-uncharted-collection-multiplayer-resurrected",
  "mario-kart-wii-service-pack-mkw-sp",
  "pokemon-fulldex",
];
const NON_GAME_IDS = [...SYSTEM_IDS, ...TOOL_IDS].sort();

const byId = (id: string) => getPorts().find((port) => port.id === id);

describe("port kinds", () => {
  it("marks the Wii menu and the Xbox 360 kernel as system", () => {
    for (const id of SYSTEM_IDS) {
      const port = byId(id);
      expect(port, id).toBeDefined();
      expect(portKind(port!), id).toBe("system");
    }
  });

  it("marks the utilities as tool", () => {
    for (const id of TOOL_IDS) {
      const port = byId(id);
      expect(port, id).toBeDefined();
      expect(portKind(port!), id).toBe("tool");
    }
  });

  it("getToolPorts returns exactly the non-game entries", () => {
    expect(
      getToolPorts()
        .map((port) => port.id)
        .sort(),
    ).toEqual(NON_GAME_IDS);
  });

  it("defaults every other entry to game", () => {
    for (const port of getPorts()) {
      if (NON_GAME_IDS.includes(port.id)) continue;
      expect(portKind(port), port.id).toBe("game");
    }
  });

  it("counts only games in getPortCount", () => {
    expect(getPortCount()).toBe(getGamePorts().length);
    expect(getPortCount()).toBe(getPorts().length - getToolPorts().length);
  });

  it("keeps non-game entries reachable through the full catalog", () => {
    for (const port of getToolPorts()) {
      expect(
        getPorts().some((entry) => entry.id === port.id),
        port.id,
      ).toBe(true);
    }
  });
});
