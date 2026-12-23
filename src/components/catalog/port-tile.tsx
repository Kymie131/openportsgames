"use client";

import { LocalizedLink as Link } from "@/components/i18n/localized-link";
import { ExternalLink } from "lucide-react";
import type { Port } from "@/lib/ports/schema";
import { GithubMark } from "@/components/platforms/github-mark";
import { PlatformMark } from "@/components/platforms/platform-mark";
import { TestBadge, type TestStatus } from "./test-badge";
import { imageAlt, isPixelArtSystem, isPlaceholderCover, primaryImage } from "@/lib/ports/images";
import { ScreenshotFrame } from "@/components/ports/screenshot-frame";
import { PortImageFallback } from "@/components/ports/port-image-fallback";
import { SystemBadge } from "@/components/platforms/system-badge";
import { useLocale, useT } from "@/lib/i18n/use-i18n";
import { cn } from "@/lib/utils";
import { Hearts, ratingLabel } from "@/components/community/rating-hearts";
import { usePortRating } from "@/components/community/rating-summary-provider";

const STATUS_TONE: Record<Port["status"], string> = {
  stable: "bg-[color-mix(in_oklab,var(--ok)_15%,transparent)] text-ok",
  beta: "bg-[color-mix(in_oklab,var(--warning)_15%,transparent)] text-warning",
  alpha: "bg-[color-mix(in_oklab,var(--danger)_15%,transparent)] text-danger",
};

export function PortTile({
  port,
  testStatus,
  stars,
  system,
  className,
  eager = false,
}: {
  port: Port;
  testStatus?: TestStatus;
  stars?: number;
  system?: string;
  className?: string;
  eager?: boolean;
}) {
  const t = useT();
  const locale = useLocale();
  const rating = usePortRating(port.id);
  const [source] = port.sources;
  const starLabel =
    stars !== undefined && stars > 0
      ? new Intl.NumberFormat(locale, { notation: "compact", maximumFractionDigits: 1 }).format(
          stars,
        )
      : undefined;
  const primary = primaryImage(port);
  const statusLabel = t.catalog[`status${cap(port.status)}`];
  const fallback = <PortImageFallback game={port.game} system={system} statusLabel={statusLabel} />;

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col gap-2.5 rounded-lg border border-border bg-surface p-3 sm:gap-3 sm:p-4",
        "transition-all duration-300",
        "hover:-translate-y-0.5 hover:border-accent/50 hover:bg-surface-2 hover:shadow-[6px_6px_0_0_color-mix(in_oklab,var(--accent)_30%,transparent)]",
        className,
      )}
    >
      <div className="group/image block overflow-hidden rounded-lg border border-border shadow-sm shadow-black/10 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-accent/50 group-hover:shadow-lg group-hover:shadow-accent/15">
        {primary ? (
          <ScreenshotFrame
            src={primary.src}
            alt={imageAlt(primary.kind, port.game, locale)}
            pixelated={isPixelArtSystem(system)}
            className={cn(
              "w-full transition-transform duration-500 group-hover/image:scale-[1.02]",
              primary.kind === "cover" && !isPlaceholderCover(primary.src)
                ? "aspect-[4/5]"
                : "aspect-video",
            )}
            eager={eager}
            fallback={fallback}
            backdrop={false}
          />
        ) : (
          <div className="aspect-video w-full">{fallback}</div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1">
        <h3 className="line-clamp-2 text-sm font-semibold leading-snug sm:text-base">
          <Link
            href={`/ports/${port.id}`}
            className="hover:text-accent-fg after:absolute after:inset-0 after:content-['']"
          >
            {port.game}
          </Link>
        </h3>
        <p className="truncate text-xs text-muted sm:text-sm" title={port.title}>
          {port.title}
        </p>
        {rating && rating.count > 0 && (
          <div className="flex items-center gap-1.5 pt-0.5">
            <Hearts value={rating.average} />
            <span className="text-xs font-medium text-foreground">
              {ratingLabel(rating.average)}
            </span>
            <span className="text-xs text-muted">({rating.count})</span>
          </div>
        )}
        {system && (
          <div className="pt-0.5">
            <SystemBadge system={system} size="sm" />
          </div>
        )}
      </div>

      <div className="flex items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5 text-muted sm:gap-2.5" aria-hidden="true">
          {port.platforms.map((platform) => (
            <PlatformMark key={platform} platform={platform} />
          ))}
        </div>
        <div className="flex w-full flex-wrap items-center justify-start gap-1.5 sm:w-auto sm:justify-end">
          {port.wip && (
            <span className="rounded-full border border-accent/40 bg-[color-mix(in_oklab,var(--accent)_12%,transparent)] px-2 py-0.5 text-xs font-medium text-accent-fg">
              {t.catalog.inDevelopment}
            </span>
          )}
          <span
            className={cn("rounded-full px-2 py-0.5 text-xs font-medium", STATUS_TONE[port.status])}
          >
            {t.catalog[`status${cap(port.status)}`]}
          </span>
          <TestBadge status={testStatus} />
        </div>
      </div>

      {(port.release.version || starLabel) && (
        <p className="text-xs text-muted">
          {port.release.version && (
            <>
              {t.catalog.version}{" "}
              <span className="font-mono text-gradient font-bold">{port.release.version}</span>
            </>
          )}
          {starLabel && <span className="ml-2 text-accent-2">★ {starLabel}</span>}
        </p>
      )}

      {source && (
        <div className="relative z-10 border-t border-border pt-2 text-xs sm:pt-3 sm:text-sm">
          <a
            href={source}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-link transition-colors duration-150 hover:text-link-hover"
            title={port.id}
          >
            {t.catalog.officialSource}
            {/^https:\/\/github\.com\//.test(source) ? (
              <GithubMark className="size-3.5" aria-hidden="true" />
            ) : (
              <ExternalLink className="size-3.5" aria-hidden="true" />
            )}
          </a>
        </div>
      )}
    </article>
  );
}

export function PortTileSkeleton({
  className,
  label = "Loading",
}: {
  className?: string;
  label?: string;
}) {
  return (
    <div
      role="status"
      aria-label={label}
      className={cn(
        "flex h-full flex-col gap-3 rounded-2xl border border-border bg-surface p-3 sm:p-4",
        className,
      )}
    >
      <div className="aspect-video animate-pulse rounded-md bg-surface-2" aria-hidden="true" />
      <div className="flex flex-1 flex-col gap-2" aria-hidden="true">
        <div className="h-4 w-3/4 animate-pulse rounded bg-surface-2" />
        <div className="h-4 w-1/2 animate-pulse rounded bg-surface-2" />
        <div className="mt-1 h-3 w-2/3 animate-pulse rounded bg-surface-2" />
      </div>
      <div className="flex items-center justify-between gap-2" aria-hidden="true">
        <div className="flex gap-2.5">
          <div className="size-4 animate-pulse rounded-sm bg-surface-2" />
          <div className="size-4 animate-pulse rounded-sm bg-surface-2" />
        </div>
        <div className="h-5 w-16 animate-pulse rounded-full bg-surface-2" />
      </div>
      <div className="border-t border-border pt-3" aria-hidden="true">
        <div className="h-4 w-24 animate-pulse rounded bg-surface-2" />
      </div>
    </div>
  );
}

function cap(value: "stable" | "beta" | "alpha"): "Stable" | "Beta" | "Alpha" {
  return (value.charAt(0).toUpperCase() + value.slice(1)) as "Stable" | "Beta" | "Alpha";
}
