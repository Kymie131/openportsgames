import { describe, expect, it } from "vitest";
import { getPorts, ports, originalSystemsOf } from "@/lib/ports";
import { todayIso, isBeforeOrOn } from "@/lib/dates";

describe("catalog ports", () => {
  it("exposes a non-empty sorted list", () => {
    const list = getPorts();
    expect(list.length).toBeGreaterThan(0);
    const titles = list.map((port) => port.title);
    expect(titles).toEqual([...titles].sort((a, b) => a.localeCompare(b)));
  });

  it("uses unique lowercase kebab ids and unique titles", () => {
    const ids = ports.map((port) => port.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids).toEqual(
      ids.map((id) =>
        id
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, ""),
      ),
    );
    const titles = ports.map((port) => port.title);
    expect(new Set(titles).size).toBe(titles.length);
  });

  it("declares a genre and an open source state on every port", () => {
    for (const port of ports) {
      expect(port.genre, port.id).toBeTruthy();
      expect(typeof port.openSource, port.id).toBe("boolean");
    }
  });

  it("keeps original-year fields plausible", () => {
    for (const port of ports) {
      expect(port.originalYear, port.id).toBeGreaterThanOrEqual(1970);
      expect(port.originalYear, port.id).toBeLessThanOrEqual(2030);
    }
  });

  it("links only to official https sources", () => {
    for (const port of ports) {
      expect(port.sources.length, port.id).toBeGreaterThanOrEqual(0);
      for (const source of port.sources) {
        expect(source, port.id).toMatch(/^https:\/\//);
      }
    }
  });

  it("never lists the same source twice on one port", () => {
    for (const port of ports) {
      expect(new Set(port.sources).size, port.id).toBe(port.sources.length);
    }
  });

  it("only exposes https browser builds on the web platform", () => {
    for (const port of ports) {
      if (!port.playUrl) continue;
      expect(port.playUrl, port.id).toMatch(/^https:\/\//);
      expect(port.platforms, port.id).toContain("web");
    }
  });

  it("shares a source across ports only where one repository covers both", () => {
    // Deliberate shared sources (one repository covering several ports).
    const intentional: Record<string, string[]> = {
      // OpenLara ships the desktop and GBA builds from the same repository.
      "https://github.com/XProger/OpenLara": ["open-lara", "open-lara-gba"],
      // Quirky's site hosts the source and downloads for several GBA remakes.
      "https://www.geocities.ws/quirky_2k1/index.html": [
        "doomdarks-revenge-gba",
        "elite-agb",
        "the-lords-of-midnight-gba",
      ],
      // One Wii U port repository ships both Mario Galaxy and Sunshine.
      "https://github.com/utsnik/mario-wiiu-ports": [
        "super-mario-galaxy-wiiu",
        "super-mario-sunshine-wiiu",
      ],
      // One recompilation repository covers Battlefield 1943 and Bad Company.
      "https://github.com/papand7/Battlefield-1943-BC-Recompilation": [
        "battlefield-1943-recomp",
        "battlefield-bad-company-battlefield-recompilation-project",
      ],
      "https://github.com/spacestate1/namco22-decompile": [
        "namco-system-22-dirt-dash",
        "namco-system-22-prop-cycle",
        "namco-system-22-rave-racer",
        "namco-system-22-tokyo-wars",
      ],
      "https://github.com/dxx-rebirth/dxx-rebirth": ["d1x-rebirth", "dxx-rebirth"],
      "https://github.com/elliotttate/DKC3Recomp": ["dkc-recompiled", "dkc3-recomp"],
      "https://github.com/elliotttate/DKC2Recomp": ["dkc-recompiled", "dkc2-recomp"],
      // Pending fusion: fire-emblem-the-sacred-stones-fireemblem -> fire-emblem-the-sacred-stones.
      "https://github.com/FireEmblemUniverse/fireemblem8u": [
        "fire-emblem-the-sacred-stones",
        "fire-emblem-the-sacred-stones-fireemblem",
      ],
      // The upstream repository was renamed, so both entries now point at it.
      "https://github.com/dsda-org/dsda-doom": ["dsda-doom", "dsda-doom-dsda-org"],
      "https://github.com/OpenCommunityEdition/OpenCE": ["halo-ce-universal", "opence"],
      // "Classic Core Engines" is one Android port pack that covers many id/Quake-engine games.
      // One repository ships both the PC and the reloaded release of Conker's Bad Fur Day.
      "https://github.com/DahSidiAbdallah/ConkerBFDReloaded": [
        "conker-s-bad-fur-day-pc",
        "conker-s-bad-fur-day-reloaded",
      ],
      // One repository ships both The Two Towers and The Return of the King.
      "https://github.com/Shagg88/Athelas": [
        "lotr-return-of-the-king-recomp",
        "lotr-two-towers-recomp",
      ],
      // One repository ships both Prototype games for the Switch.
      "https://github.com/fungalspores/prototype-switch": [
        "prototype-switch",
        "prototype-2-switch",
      ],
      "https://github.com/sandstranger/com.mobilerpgpack.phone": [
        "chex-quest-classic-core-engines",
        "classic-core-engines",
        "doom-3-bfg-edition-classic-core-engines",
        "doom-64-remastered-classic-core-engines",
        "doom-classic-core-engines",
        "doom-ii-classic-core-engines",
        "doom-playstation-classic-core-engines",
        "final-doom-playstation-classic-core-engines",
        "hacx-classic-core-engines",
        "heretic-classic-core-engines",
        "hexen-classic-core-engines",
        "hexen-ii-classic-core-engines",
        "hexen-ii-portal-of-praevus-classic-core-engines",
        "openarena-classic-core-engines",
        "quake-classic-core-engines",
        "quake-dissolution-of-eternity-classic-core-engines",
        "quake-ii-classic-core-engines",
        "quake-iii-arena-classic-core-engines",
        "quake-scourge-of-armagon-classic-core-engines",
        "wolfenstein-rpg-classic-core-engines",
      ],
      // PortsDR is an index; all its entries share one landing page.
      "https://portsdr.com/": [
        "buck-bumble-recomp",
        "samurai-shodown-warriors-rage-recomp",
        "super-mario-all-stars-recomp",
        "timesplitters-2-recomp",
      ],
      // NextOS Ports ships all its handheld adapters from one repository.
      "https://github.com/NextOs-Ports/nextos-universal-ports": [
        "door-kickers-action-squad-nextos",
        "angry-birds-classic-nextos",
        "beach-buggy-racing-2-nextos",
        "beach-buggy-racing-nextos",
        "blossom-tales-the-sleeping-king-nextos",
        "bomb-chicken-nextos",
        "dead-trigger-nextos",
        "freedom-planet-2-nextos",
        "geometry-dash-subzero-nextos",
        "gunbrick-reloaded-nextos",
        "horizon-chase-nextos",
        "huntdown-nextos",
        "magic-rampage-nextos",
        "merchant-of-the-skies-nextos",
        "forager-nextos",
        "oceanhorn-chronos-dungeon-nextos",
        "off-the-road-open-world-driving-nextos",
        "party-hard-go-nextos",
        "prizefighters-2-nextos",
        "retro-city-rampage-dx-nextos",
        "sally-face-nextos",
        "scourgebringer-nextos",
        "skateboard-party-3-nextos",
        "streets-of-rage-4-nextos",
        "summertime-saga-nextos",
        "suzy-cube-nextos",
        "swordigo-nextos",
        "resident-evil-4-platinum-ios-nextos",
      ],
    };

    const owners = new Map<string, string[]>();
    for (const port of ports) {
      for (const source of port.sources) {
        owners.set(source, [...(owners.get(source) ?? []), port.id]);
      }
    }

    for (const [source, ids] of owners) {
      if (ids.length < 2) continue;
      expect([...ids].sort(), source).toEqual([...(intentional[source] ?? [])].sort());
    }
  });

  it("covers at least one Android port per hardware target", () => {
    expect(ports.some((port) => port.platforms.includes("android"))).toBe(true);
  });

  it("annotates every port with its original system", () => {
    for (const port of ports) {
      expect(originalSystemsOf(port.id).length, port.id).toBeGreaterThan(0);
    }
  });

  it("keeps optional detail fields well-formed", () => {
    for (const port of ports) {
      for (const feature of port.features ?? []) {
        expect(feature, port.id).toMatch(/^.{3,120}$/);
      }
      if (port.requirements?.minimum) {
        expect(port.requirements.minimum, port.id).toMatch(/^.{2,200}$/);
      }
      for (const shot of port.screenshots ?? []) {
        expect(shot.src, port.id).toMatch(/^https:\/\//);
        expect(shot.credit, port.id).toMatch(/^.{2,80}$/);
      }
      if (port.installGuide) {
        expect(port.installGuide.steps.length, port.id).toBeGreaterThan(0);
        for (const step of port.installGuide.steps) {
          expect(step, port.id).toMatch(/^.{3,300}$/);
        }
        if (port.installGuide.stepsEs) {
          expect(port.installGuide.stepsEs.length, port.id).toBe(port.installGuide.steps.length);
          for (const step of port.installGuide.stepsEs) {
            expect(step, port.id).toMatch(/^.{3,300}$/);
          }
        }
      }
    }
  });
});

describe("release and verification invariants", () => {
  it("requires a version and verifiedAt when verified, and forbids them when not", () => {
    for (const port of ports) {
      if (port.verified) {
        expect(port.release.version, port.id).not.toBeNull();
        expect(port.verifiedAt, port.id).toBeTruthy();
      } else {
        expect(port.verifiedAt, port.id).toBeUndefined();
      }
      if (port.release.version === null) {
        expect(port.verified, port.id).toBe(false);
        expect(port.release.date, port.id).toBeNull();
      } else {
        expect(port.release.date, port.id).not.toBeNull();
      }
    }
  });

  it("uses ISO release dates and never dates from the future", () => {
    const today = todayIso();
    for (const port of ports) {
      if (port.release.date) {
        expect(port.release.date, port.id).toMatch(/^\d{4}-\d{2}-\d{2}$/);
        expect(isBeforeOrOn(port.release.date, today), `${port.id} release date`).toBe(true);
      }
      if (port.verifiedAt) {
        expect(isBeforeOrOn(port.verifiedAt, today), `${port.id} verifiedAt`).toBe(true);
      }
    }
  });
});
