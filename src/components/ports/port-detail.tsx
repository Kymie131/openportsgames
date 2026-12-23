"use client";

import { useState, type ReactNode } from "react";
import { LocalizedLink as Link } from "@/components/i18n/localized-link";
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronDown,
  CircleAlert,
  CircleCheck,
  Clock,
  Download,
  ExternalLink,
  FileText,
  Gamepad2,
  Globe,
  MessageCircle,
  Play,
} from "lucide-react";
import type { HardwareProfile, Port, TestRecord } from "@/lib/ports/schema";
import { portKind } from "@/lib/ports/schema";
import type { TestStatus } from "@/components/catalog/test-badge";
import { TestBadge } from "@/components/catalog/test-badge";
import { GiteaMark } from "@/components/platforms/gitea-mark";
import { GithubMark } from "@/components/platforms/github-mark";
import { PlatformMark } from "@/components/platforms/platform-mark";
import { SystemMark } from "@/components/platforms/system-mark";
import { SystemBadge } from "@/components/platforms/system-badge";
import { Button } from "@/components/ui/button";
import { ScreenshotFrame } from "@/components/ports/screenshot-frame";
import { PortImageFallback } from "@/components/ports/port-image-fallback";
import { VideoEmbed } from "@/components/ports/video-embed";
import { consoleLogoForSystem } from "@/content/ports/console-logos";
import { isPixelArtSystem } from "@/lib/ports/images";
import { formatDate } from "@/lib/dates";
import { assetPath, cn } from "@/lib/utils";
import { useLocale, useT } from "@/lib/i18n/use-i18n";

const STATUS_TONE: Record<Port["status"], string> = {
  stable: "bg-[color-mix(in_oklab,var(--ok)_15%,transparent)] text-ok",
  beta: "bg-[color-mix(in_oklab,var(--warning)_15%,transparent)] text-warning",
  alpha: "bg-[color-mix(in_oklab,var(--danger)_15%,transparent)] text-danger",
};

function reportUrl(port: Port): string {
  const title = encodeURIComponent(`Broken link or wrong data: ${port.title}`);
  const body = encodeURIComponent(
    [
      "## Problem",
      "",
      "- Port: `" + port.id + "`",
      "- Current version: " + (port.release.version ?? "rolling builds"),
      "- Page: `/ports/" + port.id + "`",
      "",
      "What is wrong?",
    ].join("\n"),
  );
  return `https://github.com/Kymie131/openportsgames/issues/new?title=${title}&body=${body}`;
}

/** Most recent date the entry can be considered updated. */
function lastUpdated(port: Port): string | undefined {
  const dates = [
    port.release.date,
    port.verifiedAt,
    port.updatedAt,
    ...(port.releases ?? []).map((release) => release.date),
  ].filter((date): date is string => Boolean(date));

  return dates.length > 0 ? dates.sort().at(-1) : undefined;
}

export function PortDetail({
  port,
  tests,
  hardwareById,
  originalSystem,
  related,
  testStatus,
}: {
  port: Port;
  tests: TestRecord[];
  hardwareById: Record<string, HardwareProfile>;
  originalSystem: string;
  related: { id: string; title: string; game: string }[];
  testStatus?: TestStatus;
}) {
  const t = useT();
  const locale = useLocale();
  const needsOriginalAssets = !port.noOriginalGameRequired;
  const isGame = portKind(port) === "game";
  const primarySource = port.sources[0];
  const lastModified = lastUpdated(port);
  const guide = port.installGuide;
  const controls = guide?.controls ?? [];
  const knownIssues =
    locale === "es" && guide?.knownIssuesEs ? guide.knownIssuesEs : (guide?.knownIssues ?? []);
  const [showReleaseHistory, setShowReleaseHistory] = useState(false);
  const statusLabel = t.catalog[statusKey(port.status)];
  const imageFallback = (
    <PortImageFallback game={port.game} system={originalSystem} statusLabel={statusLabel} />
  );

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-3">
        <Link
          href={isGame ? "/ports" : "/tools"}
          className="inline-flex items-center gap-1 text-sm text-link transition-colors hover:text-link-hover"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          {isGame ? t.detail.backToCatalog : t.detail.backToTools}
        </Link>

        <header className="flex flex-col gap-3">
          <div className="flex flex-col gap-1.5">
            <p className="text-sm text-muted">{port.game}</p>
            <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              {port.title}
            </h1>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {port.platforms.map((platform) => (
                  <span
                    key={platform}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-2/60 px-2 py-0.5 text-xs font-medium text-muted"
                  >
                    <PlatformMark platform={platform} className="size-3.5" />
                    {t.platforms[platform]}
                  </span>
                ))}
              </div>
              <SystemBadge system={originalSystem} />
              <TestBadge status={testStatus} />
              {lastModified && (
                <span className="inline-flex items-center gap-1 rounded-full border border-border px-2 py-0.5 text-xs font-medium text-muted">
                  <Clock className="size-3" aria-hidden="true" />
                  {t.detail.lastUpdated} {formatDate(lastModified, locale)}
                </span>
              )}
              <span
                className={
                  STATUS_TONE[port.status] + " rounded-full px-2 py-0.5 text-xs font-medium"
                }
              >
                {t.catalog[statusKey(port.status)]}
              </span>
              {port.wip && (
                <span className="rounded-full border border-accent/40 bg-[color-mix(in_oklab,var(--accent)_12%,transparent)] px-2 py-0.5 text-xs font-medium text-accent-fg">
                  {t.detail.inDevelopment}
                </span>
              )}
              {!port.openSource && (
                <span className="rounded-full bg-[color-mix(in_oklab,var(--danger)_15%,transparent)] px-2 py-0.5 text-xs font-medium text-danger">
                  {t.catalog.closedSource}
                </span>
              )}
              {port.openSource && port.originalGameLicense === "proprietary" && (
                <span className="rounded-full bg-[color-mix(in_oklab,var(--warning)_15%,transparent)] px-2 py-0.5 text-xs font-medium text-warning">
                  {t.catalog.proprietaryGame}
                </span>
              )}
              {port.status === "alpha" && (
                <span className="rounded-full border border-border px-2 py-0.5 text-xs font-medium text-muted">
                  {t.catalog.experimental}
                </span>
              )}
              <span className="rounded-full border border-border px-2 py-0.5 text-xs font-medium text-muted">
                {port.sourceVerified ? t.detail.verifiedSource : t.detail.unverifiedSource}
              </span>
              {port.sourceDead && (
                <span className="rounded-full bg-[color-mix(in_oklab,var(--danger)_15%,transparent)] px-2 py-0.5 text-xs font-medium text-danger">
                  {t.detail.deadSource}
                </span>
              )}
            </div>
            {primarySource && (
              <Button asChild size="sm" className="shrink-0">
                <a href={primarySource} target="_blank" rel="noopener noreferrer">
                  {t.detail.officialSource}
                  <ExternalLink className="size-3.5" aria-hidden="true" />
                </a>
              </Button>
            )}
          </div>
        </header>
      </div>

      {port.cover ? (
        <figure className="relative">
          <ScreenshotFrame
            src={port.cover.src}
            alt={port.cover.alt}
            eager
            className="aspect-video w-full rounded-xl border border-border"
            fallback={imageFallback}
          />
          <ConsoleBadge system={originalSystem} />
        </figure>
      ) : port.screenshots && port.screenshots.length > 0 ? (
        <PortGallery
          screenshots={port.screenshots}
          originalSystem={originalSystem}
          fallback={imageFallback}
        />
      ) : (
        <figure className="relative flex aspect-video items-center justify-center overflow-hidden rounded-xl border border-border bg-gradient-to-br from-surface-2 to-surface">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,color-mix(in_srgb,var(--accent)_12%,transparent)_0%,transparent_65%)]" />
          <div className="relative z-10 flex flex-col items-center gap-2 px-6 text-center">
            <span className="text-sm font-mono text-muted tracking-wider uppercase">
              {originalSystem}
            </span>
            <span className="max-w-md text-2xl font-bold leading-tight tracking-tight text-foreground/70">
              {port.game}
            </span>
          </div>
          <ConsoleBadge system={originalSystem} />
        </figure>
      )}

      {port.playUrl && (
        <div className="flex flex-col gap-2 rounded-xl border border-accent/40 bg-[color-mix(in_oklab,var(--accent)_8%,transparent)] p-4">
          <a
            href={port.playUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-1.5 rounded-md bg-accent px-3 py-2 text-sm font-medium text-accent-contrast transition-colors hover:bg-accent-hover"
          >
            <Play className="size-4" aria-hidden="true" />
            {t.detail.playInBrowser}
          </a>
          <p className="text-xs leading-5 text-muted">{t.detail.playInBrowserHint}</p>
        </div>
      )}

      {port.warning && (
        <p className="rounded-xl border border-warning/40 bg-[color-mix(in_oklab,var(--warning)_12%,transparent)] px-4 py-3 text-sm leading-relaxed text-warning">
          {locale === "es" ? (port.warningEs ?? port.warning) : port.warning}
        </p>
      )}

      {port.wip && (
        <p className="rounded-xl border border-accent/40 bg-[color-mix(in_oklab,var(--accent)_10%,transparent)] px-4 py-3 text-sm leading-relaxed text-accent-fg">
          {t.detail.inDevelopmentNotice}
        </p>
      )}

      {!port.noOriginalGameRequired && (
        <section className="rounded-xl border border-accent/30 bg-[color-mix(in_oklab,var(--accent)_7%,transparent)] p-4">
          <div className="flex items-start gap-3">
            <Gamepad2 className="mt-0.5 size-5 shrink-0 text-accent-fg" aria-hidden="true" />
            <div>
              <h2 className="text-sm font-semibold text-foreground">{t.detail.yourGameCopy}</h2>
              <p className="mt-1 text-sm leading-6 text-muted">{t.detail.yourGameCopyDesc}</p>
            </div>
          </div>
        </section>
      )}

      {port.downloads && port.downloads.length > 0 && (
        <section className="flex flex-col gap-3" aria-labelledby="download-heading">
          <div>
            <h2 id="download-heading" className="text-lg font-semibold tracking-tight">
              {t.detail.downloadTitle}
            </h2>
            <p className="mt-1 text-sm text-muted">{t.detail.downloadSubtitle}</p>
          </div>
          <ul className="grid gap-2 sm:grid-cols-2">
            {port.downloads.map((download) => (
              <li key={download.url}>
                <a
                  href={download.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-xl border border-border bg-surface px-4 py-3 transition-colors hover:border-accent/50 hover:bg-surface-2"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <Download className="size-4 shrink-0 text-accent-fg" aria-hidden="true" />
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-medium text-foreground">
                        {download.label}
                      </span>
                      {download.note && (
                        <span className="mt-0.5 block text-xs text-muted">{download.note}</span>
                      )}
                    </span>
                  </span>
                  <span className="flex shrink-0 items-center gap-2 text-xs text-muted">
                    {download.size && <span className="font-mono">{download.size}</span>}
                    <ArrowUpRight
                      className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <p className="text-xs text-muted">{t.detail.downloadNote}</p>
        </section>
      )}

      {isGame && (
        <section className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
          <div className="flex flex-col gap-2">
            <h2 className="text-lg font-semibold tracking-tight">{t.detail.gameAbout}</h2>
            {port.summary || port.summaryEs ? (
              <p className="text-sm leading-relaxed text-muted">
                {locale === "es" ? (port.summaryEs ?? port.summary) : port.summary}
              </p>
            ) : (
              <p className="text-sm leading-relaxed text-muted">{t.detail.noGameSummary}</p>
            )}
          </div>
          <dl
            className={cn(
              "mt-5 grid grid-cols-2 gap-4",
              port.publisher === "Unknown" ? "sm:grid-cols-3" : "sm:grid-cols-4",
            )}
          >
            <div className="flex flex-col gap-0.5">
              <dt className="text-xs text-muted">{t.detail.gameYear}</dt>
              <dd className="text-sm font-medium text-foreground">{port.originalYear}</dd>
            </div>
            {port.publisher !== "Unknown" && (
              <div className="flex flex-col gap-0.5">
                <dt className="text-xs text-muted">{t.detail.gamePublisher}</dt>
                <dd className="text-sm font-medium text-foreground">{port.publisher}</dd>
              </div>
            )}
            <div className="flex flex-col gap-0.5">
              <dt className="text-xs text-muted">{t.detail.gameGenre}</dt>
              <dd className="text-sm font-medium text-foreground">
                {t.catalog.genres[port.genre]}
              </dd>
            </div>
            <div className="flex flex-col gap-0.5">
              <dt className="text-xs text-muted">{t.detail.originalSystem}</dt>
              <dd>
                <SystemBadge system={originalSystem} size="sm" />
              </dd>
            </div>
          </dl>
          {(port.summary || port.summaryEs) && (
            <p className="mt-4 text-[11px] text-muted">{port.summaryGenerated ? t.detail.generatedSummaryNote : t.detail.gameSummaryNote}</p>
          )}
        </section>
      )}

      <dl className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="flex flex-col gap-0.5">
          <dt className="text-xs text-muted">{t.detail.originalSystem}</dt>
          <dd className="flex items-center gap-1.5 text-sm">
            <SystemMark system={originalSystem} />
            <span>{originalSystem}</span>
          </dd>
        </div>
        <Row label={t.detail.technique} value={t.portTypes[port.portType]} />
        <Row
          label={t.detail.license}
          value={
            port.license.spdx === "NOASSERTION"
              ? t.detail.licenseNotDetected
              : port.license.note
                ? `${port.license.spdx} · ${port.license.note}`
                : port.license.spdx
          }
        />
        {port.release.version && (
          <Row label={t.detail.version} value={port.release.version} tone="teal" />
        )}
        {port.release.date && (
          <Row label={t.detail.date} value={formatDate(port.release.date, locale)} />
        )}
      </dl>

      {port.notes && (
        <section className="flex flex-col gap-2">
          <h2 className="text-lg font-semibold tracking-tight">{t.detail.about}</h2>
          <p className="text-sm leading-relaxed text-muted">
            {locale === "es" ? (port.notesEs ?? port.notes) : port.notes}
          </p>
          {locale === "es" && !port.notesEs && (
            <p className="text-xs text-muted">{t.detail.onlyEnglish}</p>
          )}
          {needsOriginalAssets && <p className="text-sm text-muted">{t.detail.dependencies}</p>}
        </section>
      )}

      {port.aiDisclosure && (
        <section className="flex flex-col gap-1">
          <h2 className="text-lg font-semibold tracking-tight">{t.detail.aiLabel}</h2>
          <p className="text-sm leading-relaxed text-muted">“{port.aiDisclosure.quote}”</p>
          <a
            href={port.aiDisclosure.source}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-link transition-colors hover:text-link-hover"
          >
            {t.detail.aiSource}
          </a>
        </section>
      )}

      {port.features && port.features.length > 0 && (
        <section className="flex flex-col gap-2">
          <h2 className="text-lg font-semibold tracking-tight">{t.detail.features}</h2>
          <ul className="flex list-disc flex-col gap-1.5 pl-5 text-sm text-muted">
            {(locale === "es" && port.featuresEs ? port.featuresEs : port.features).map(
              (feature) => (
                <li key={feature}>{feature}</li>
              ),
            )}
          </ul>
          {locale === "es" && !port.featuresEs && (
            <p className="text-xs text-muted">{t.detail.onlyEnglish}</p>
          )}
        </section>
      )}

      {guide && (
        <section className="flex flex-col gap-3" aria-labelledby="install-heading">
          <h2 id="install-heading" className="text-lg font-semibold tracking-tight">
            {guide.title ?? t.detail.installTitle}
          </h2>
          <ol className="flex list-decimal flex-col gap-1.5 pl-5 text-sm leading-relaxed text-muted">
            {guide.steps.map((step, index) => (
              <li key={index}>{locale === "es" ? (guide.stepsEs?.[index] ?? step) : step}</li>
            ))}
          </ol>

          {controls.length > 0 && (
            <div className="flex flex-col gap-2">
              <h3 className="text-sm font-semibold text-foreground">{t.detail.controls}</h3>
              <dl className="grid gap-1.5 sm:grid-cols-2">
                {controls.map((control) => (
                  <div
                    key={`${control.input}-${control.action}`}
                    className="flex items-baseline justify-between gap-3 rounded-md border border-border bg-surface-2/40 px-3 py-1.5 text-sm"
                  >
                    <dt className="shrink-0 rounded border border-border bg-surface px-1.5 py-0.5 font-mono text-[11px] leading-4 text-foreground">
                      {control.input}
                    </dt>
                    <dd className="text-right text-muted">
                      {locale === "es" ? (control.actionEs ?? control.action) : control.action}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {knownIssues.length > 0 && (
            <div className="rounded-xl border border-warning/30 bg-[color-mix(in_oklab,var(--warning)_8%,transparent)] p-3">
              <h3 className="flex items-center gap-1.5 text-sm font-semibold text-warning">
                <CircleAlert className="size-4 shrink-0" aria-hidden="true" />
                {t.detail.knownIssues}
              </h3>
              <ul className="mt-1.5 flex list-disc flex-col gap-1 pl-5 text-sm leading-relaxed text-muted">
                {knownIssues.map((issue) => (
                  <li key={issue}>{issue}</li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      {port.releases && port.releases.length > 1 && (
        <section className="flex flex-col gap-3" aria-labelledby="releases-heading">
          <h2 id="releases-heading" className="text-lg font-semibold tracking-tight">
            {t.detail.releaseHistory}
          </h2>
          <button
            type="button"
            onClick={() => setShowReleaseHistory((value) => !value)}
            aria-expanded={showReleaseHistory}
            aria-controls="releases-list"
            className="flex w-fit items-center gap-1.5 rounded-md border border-border bg-surface-2/60 px-3 py-1.5 text-sm text-foreground transition-colors hover:border-accent/50 hover:text-accent-fg"
          >
            {showReleaseHistory ? t.detail.hideReleaseHistory : t.detail.showReleaseHistory}
            <span className="font-mono text-xs text-muted">({port.releases.length})</span>
            <ChevronDown
              className={cn("size-4 transition-transform", showReleaseHistory && "rotate-180")}
              aria-hidden="true"
            />
          </button>
          <ol
            id="releases-list"
            hidden={!showReleaseHistory}
            className="flex flex-col gap-3 border-l border-border pl-4"
          >
            {port.releases.map((release, index) => {
              const notes =
                locale === "es" ? (release.notesEs ?? release.notes) : release.notes;
              return (
                <li key={`${release.version}-${release.date}-${index}`} className="relative">
                  <span
                    className={cn(
                      "absolute -left-[21.5px] top-1.5 size-2.5 rounded-full ring-2 ring-background",
                      index === 0 ? "bg-accent" : "bg-border",
                    )}
                    aria-hidden="true"
                  />
                  <div className="flex flex-wrap items-center gap-2">
                    {release.url ? (
                      <a
                        href={release.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-sm font-medium text-foreground underline-offset-4 hover:text-link hover:underline"
                      >
                        {release.version}
                        <ExternalLink className="size-3" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="font-mono text-sm font-medium text-foreground">
                        {release.version}
                      </span>
                    )}
                    <time dateTime={release.date} className="text-xs text-muted">
                      {formatDate(release.date, locale)}
                    </time>
                    {index === 0 && (
                      <span className="rounded-full bg-[color-mix(in_oklab,var(--accent)_14%,transparent)] px-2 py-0.5 text-[11px] font-medium text-accent-fg">
                        {t.detail.latestRelease}
                      </span>
                    )}
                  </div>
                  {notes && <p className="mt-1 text-sm leading-relaxed text-muted">{notes}</p>}
                </li>
              );
            })}
          </ol>
        </section>
      )}

      {port.requirements && (port.requirements.minimum || port.requirements.recommended) && (
        <section className="flex flex-col gap-2">
          <h2 className="text-lg font-semibold tracking-tight">{t.detail.requirements}</h2>
          <dl className="flex flex-col gap-2 text-sm text-muted">
            {port.requirements.minimum && (
              <Row label={t.detail.minimum} value={port.requirements.minimum} />
            )}
            {port.requirements.recommended && (
              <Row label={t.detail.recommended} value={port.requirements.recommended} />
            )}
          </dl>
        </section>
      )}

      {port.cover && port.screenshots && port.screenshots.length > 0 && (
        <section className="flex flex-col gap-2">
          <h2 className="text-lg font-semibold tracking-tight">{t.detail.screenshots}</h2>
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {port.screenshots.map((shot) => (
              <li key={shot.src}>
                <ScreenshotFrame
                  src={shot.src}
                  alt={shot.alt}
                  pixelated={isPixelArtSystem(originalSystem)}
                  className="aspect-video w-full rounded-xl border border-border"
                  fallback={imageFallback}
                />
                {shot.credit && <p className="mt-1 text-xs text-muted">{shot.credit}</p>}
              </li>
            ))}
          </ul>
        </section>
      )}

      {port.videos && port.videos.length > 0 && (
        <section className="flex flex-col gap-3" aria-labelledby="videos-heading">
          <h2 id="videos-heading" className="text-lg font-semibold tracking-tight">
            {t.detail.videos}
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2">
            {port.videos.map((video) => (
              <li key={video.url} className="flex flex-col gap-2">
                <VideoEmbed
                  url={video.url}
                  title={video.title}
                  thumbnail={video.thumbnail}
                />
                <p className="line-clamp-2 text-sm font-medium text-foreground">{video.title}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="flex flex-col gap-2">
        <h2 className="text-lg font-semibold tracking-tight">{t.detail.whereToGet}</h2>
        {port.sourceIsIndex && <p className="text-sm text-muted">{t.detail.indexSource}</p>}
        {port.sourceDead && <p className="text-sm text-danger">{t.detail.deadSourceNote}</p>}
        <ul className="flex flex-col gap-2 text-sm">
          {port.sources.map((source) => (
            <li key={source}>
              <a
                href={source}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-w-0 max-w-full items-center gap-1.5 text-link transition-colors hover:text-link-hover"
                title={t.detail.officialSource}
              >
                {/^https:\/\/github\.com\//.test(source) ? (
                  <GithubMark className="size-4 shrink-0" aria-hidden="true" />
                ) : /^https:\/\/gitea\.com\//.test(source) ? (
                  <GiteaMark className="size-4 shrink-0" aria-hidden="true" />
                ) : (
                  <ExternalLink className="size-4 shrink-0" aria-hidden="true" />
                )}
                <span className="truncate">
                  {source.replace(/^https?:\/\/(?:www\.)?/, "").replace(/\/$/, "")}
                </span>
              </a>
            </li>
          ))}
          {port.website && (
            <li>
              <a
                href={port.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-link transition-colors hover:text-link-hover"
              >
                <Globe className="size-4" aria-hidden="true" />
                {t.detail.website}
              </a>
            </li>
          )}
          {port.discord && (
            <li>
              <a
                href={port.discord}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-link transition-colors hover:text-link-hover"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                {t.detail.discord}
              </a>
            </li>
          )}
          {port.docs && (
            <li>
              <a
                href={port.docs}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-link transition-colors hover:text-link-hover"
              >
                <FileText className="size-4" aria-hidden="true" />
                {t.detail.documentation}
              </a>
            </li>
          )}
        </ul>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold tracking-tight">{t.detail.tests}</h2>
        {tests.length === 0 ? (
          <p className="text-sm text-muted">{t.detail.noTests}</p>
        ) : (
          <ul className="flex flex-col gap-3">
            {tests.map((test) => {
              const stale = port.release.version !== null && test.version !== port.release.version;
              const profile = hardwareById[test.hardwareId];
              return (
                <li
                  key={test.id}
                  className={
                    stale
                      ? "rounded-xl border border-border bg-surface-2 p-4"
                      : "rounded-xl border border-border bg-surface p-4"
                  }
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {test.result === "pass" ? (
                        <CircleCheck className="size-4 text-ok" aria-hidden="true" />
                      ) : (
                        <CircleAlert className="size-4 text-danger" aria-hidden="true" />
                      )}
                      <span className="text-sm font-medium">
                        {t.detail.result} · {t.detail[resultKey(test.result)]}
                      </span>
                      {stale && <span className="text-xs text-muted">{t.detail.testStale}</span>}
                    </div>
                    <span className="text-sm">{test.version}</span>
                  </div>
                  <dl className="mt-2 grid grid-cols-1 gap-x-6 gap-y-1 text-sm text-muted sm:grid-cols-2 lg:grid-cols-4">
                    <div>
                      <dt className="text-xs">{t.detail.tester}</dt>
                      <dd>
                        <a
                          href={`https://github.com/${test.testerId}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-link hover:text-link-hover"
                        >
                          {test.testerId}
                        </a>
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs">{t.detail.hardware}</dt>
                      <dd>{profile?.label ?? test.hardwareId}</dd>
                    </div>
                    <div>
                      <dt className="text-xs">{t.detail.date}</dt>
                      <dd>{formatDate(test.date, locale)}</dd>
                    </div>
                    <div>
                      <dt className="text-xs">{t.detail.version}</dt>
                      <dd>{test.version}</dd>
                    </div>
                  </dl>
                  {test.notes && <p className="mt-2 text-sm text-muted">{test.notes}</p>}
                </li>
              );
            })}
          </ul>
        )}
        <div>
          <a
            href={reportUrl(port)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-2 text-sm text-muted transition-colors hover:border-accent-hover hover:text-foreground"
          >
            <CircleAlert className="size-4" aria-hidden="true" />
            {t.detail.report}
          </a>
        </div>
      </section>

      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="border-t border-border pt-6">
          <h2 id="related-heading" className="mb-3 text-sm font-semibold text-foreground">
            {t.detail.related}
          </h2>
          <ul className="flex flex-col gap-2">
            {related.map((entry) => (
              <li key={entry.id}>
                <Link
                  href={`/ports/${entry.id}`}
                  className="text-sm text-link transition-colors hover:text-link-hover"
                >
                  {entry.game === entry.title ? entry.title : `${entry.game} — ${entry.title}`}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

function Row({ label, value, tone }: { label: string; value: string; tone?: "teal" }) {
  return (
    <div className="flex flex-col gap-0.5">
      <dt className="text-xs text-muted">{label}</dt>
      <dd className={cn("text-sm", tone === "teal" && "font-mono text-accent-3")}>{value}</dd>
    </div>
  );
}

function statusKey(status: Port["status"]): "statusStable" | "statusBeta" | "statusAlpha" {
  const map: Record<Port["status"], "statusStable" | "statusBeta" | "statusAlpha"> = {
    stable: "statusStable",
    beta: "statusBeta",
    alpha: "statusAlpha",
  };
  return map[status];
}

function resultKey(result: TestRecord["result"]): "resultPass" | "resultFail" {
  return result === "pass" ? "resultPass" : "resultFail";
}

function ConsoleBadge({ system }: { system: string }) {
  const logo = consoleLogoForSystem(system);
  if (!logo) return null;
  return (
    <span
      className="absolute bottom-2 right-2 rounded-xl bg-background/85 px-2 py-1.5 ring-1 ring-border backdrop-blur-md sm:bottom-3 sm:right-3 sm:px-2.5 sm:py-2"
      role="img"
      aria-label={system}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={logo} alt="" className="h-6 w-auto object-contain sm:h-8" />
    </span>
  );
}

function PortGallery({
  screenshots,
  originalSystem,
  fallback,
}: {
  screenshots: NonNullable<Port["screenshots"]>;
  originalSystem: string;
  fallback?: ReactNode;
}) {
  const t = useT();
  const [index, setIndex] = useState(0);
  const active = screenshots[Math.min(index, screenshots.length - 1)];

  return (
    <section className="flex flex-col gap-2">
      <h2 className="text-lg font-semibold tracking-tight">{t.detail.screenshots}</h2>
      <figure className="relative">
        <ScreenshotFrame
          src={active.src}
          alt={active.alt}
          pixelated={isPixelArtSystem(originalSystem)}
          eager
          className="aspect-video w-full rounded-xl border border-border"
          fallback={fallback}
        />
        <ConsoleBadge system={originalSystem} />
        {active.credit && (
          <figcaption className="mt-1 text-xs text-muted">{active.credit}</figcaption>
        )}
      </figure>
      {screenshots.length > 1 && (
        <div
          className="flex gap-2 overflow-x-auto pb-1"
          role="group"
          aria-label={t.detail.screenshots}
        >
          {screenshots.map((shot, i) => (
            <button
              key={shot.src}
              type="button"
              onClick={() => setIndex(i)}
              aria-pressed={i === index}
              aria-label={shot.alt}
              className={
                "min-h-11 shrink-0 overflow-hidden rounded-md border-2 bg-surface-2 transition-colors duration-150 " +
                (i === index ? "border-accent" : "border-transparent hover:border-accent-hover")
              }
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={assetPath(shot.src)}
                alt=""
                className={cn(
                  "h-16 w-28 object-contain",
                  isPixelArtSystem(originalSystem) && "image-pixelated",
                )}
                loading="lazy"
              />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
