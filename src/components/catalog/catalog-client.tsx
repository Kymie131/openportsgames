"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import * as Dialog from "@radix-ui/react-dialog";
import { ChevronDown, Search, SlidersHorizontal, X } from "lucide-react";
import type { ReactNode } from "react";
import type { Port } from "@/lib/ports/schema";
import {
  activeFilterCount,
  applyCatalog,
  buildIndex,
  catalogStateToParams,
  defaultCatalogState,
  hasActiveFilters,
  MAX_QUERY_LENGTH,
  paginate,
  pageWindow,
  parseCatalogState,
  SCOPED_PLATFORMS,
  type CatalogScope,
  type CatalogState,
  type FeaturesValue,
  type GenreValue,
  type SortKey,
  type SourceValue,
  type StateValue,
  type StatusValue,
  type TechniqueValue,
  type TestedValue,
} from "@/lib/ports/catalog";
import { PortTile } from "./port-tile";
import { useLocale, useT } from "@/lib/i18n/use-i18n";
import { localizePath } from "@/lib/i18n/locales";
import { cn } from "@/lib/utils";

function toggleValue(list: string[], value: string): string[] {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
}

export function CatalogClient({
  ports,
  testStatuses,
  testResults,
  originalSystems,
  stars,
  scope,
  page,
  basePath,
}: {
  ports: Port[];
  testStatuses: Record<string, "current" | "stale">;
  testResults: Record<string, "pass" | "fail">;
  originalSystems: Record<string, string[]>;
  stars: Record<string, number>;
  scope: CatalogScope;
  /** Current 1-based page, from the path (`/ports/page/N/`). */
  page: number;
  /** Section path without the locale, e.g. `/ports`, `/pc`, `/android`. */
  basePath: string;
}) {
  const t = useT();
  const locale = useLocale();

  // The server render and the first client render both use the default state so
  // hydration matches. The filters are read from the URL after mount, which lets
  // the static HTML keep the crawlable list instead of bailing out to CSR.
  const [state, setState] = useState<CatalogState>(defaultCatalogState);
  const [draft, setDraft] = useState(state.query);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const index = useMemo(() => buildIndex(ports), [ports]);
  const systems = useMemo(() => {
    const counts = new Map<string, number>();
    const scopedPlatforms = SCOPED_PLATFORMS[scope];
    for (const port of ports) {
      if (!port.platforms.some((platform) => scopedPlatforms.includes(platform))) continue;
      const names = new Set(
        (originalSystems[port.id] ?? []).filter((name) => name && name !== "Unknown"),
      );
      for (const name of names) counts.set(name, (counts.get(name) ?? 0) + 1);
    }
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([name]) => name);
  }, [ports, originalSystems, scope]);
  const { results, total } = useMemo(
    () => applyCatalog(ports, index, state, scope, { originalSystems, testResults, stars }),
    [ports, index, state, scope, originalSystems, testResults, stars],
  );
  const pageResult = useMemo(() => paginate(results, page), [results, page]);

  const sectionHref = localizePath(locale, basePath);

  // Progressive enhancement: read the filters from the URL once mounted and on
  // back/forward, without forcing the whole subtree to render on the client.
  useEffect(() => {
    const readUrl = () => setState(parseCatalogState(new URLSearchParams(window.location.search)));
    readUrl();
    window.addEventListener("popstate", readUrl);
    return () => window.removeEventListener("popstate", readUrl);
  }, []);

  const queryParams = () => {
    const params = catalogStateToParams({ ...state, page: 1 });
    return params.size ? `?${params.toString()}` : "";
  };

  const pageHref = (target: number) => {
    const base = target === 1 ? sectionHref : `${sectionHref}page/${target}/`;
    return `${base}${queryParams()}`;
  };

  // Sync draft when the query changes externally (navigation, back/forward).
  const pushedQuery = useRef(state.query);
  useEffect(() => {
    if (state.query === pushedQuery.current) return;
    pushedQuery.current = state.query;
    setDraft(state.query);
  }, [state.query]);

  const scopePlatforms = SCOPED_PLATFORMS[scope];

  const commit = (next: CatalogState) => {
    const params = catalogStateToParams({ ...next, page: 1 });
    const href = params.size ? `${sectionHref}?${params.toString()}` : sectionHref;
    setState({ ...next, page: 1 });
    window.history.replaceState(null, "", href);
  };

  const clear = () => {
    pushedQuery.current = "";
    setDraft("");
    setState(defaultCatalogState);
    window.history.replaceState(null, "", sectionHref);
  };

  const resultsHeadingRef = useRef<HTMLHeadingElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const visiblePage = useRef(pageResult.page);
  useEffect(() => {
    if (visiblePage.current === pageResult.page) return;
    visiblePage.current = pageResult.page;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gridRef.current?.scrollIntoView({
      block: "start",
      behavior: reduceMotion ? "auto" : "smooth",
    });
    resultsHeadingRef.current?.focus({ preventScroll: true });
  }, [pageResult.page]);

  useEffect(() => {
    if (draft === state.query) return;
    const id = window.setTimeout(() => {
      pushedQuery.current = draft;
      const next = { ...state, query: draft, page: 1 };
      const params = catalogStateToParams(next);
      setState(next);
      window.history.replaceState(
        null,
        "",
        params.size ? `${sectionHref}?${params.toString()}` : sectionHref,
      );
    }, 150);
    return () => window.clearTimeout(id);
  }, [draft, state, sectionHref]);

  const filterCount = activeFilterCount(state);
  const hasQuery = state.query.trim().length > 0;
  const canClear = hasActiveFilters(state) || hasQuery;
  const filterChips: { key: SectionFilterKeys; value: string; label: string }[] = [
    ...state.platform.map((value) => ({
      key: "platform" as const,
      value,
      label: t.platforms[value],
    })),
    ...state.system.map((value) => ({ key: "system" as const, value, label: value })),
    ...state.technique.map((value) => ({
      key: "technique" as const,
      value,
      label: t.portTypes[value],
    })),
    ...state.status.map((value) => ({
      key: "status" as const,
      value,
      label:
        value === "stable"
          ? t.catalog.statusStable
          : value === "beta"
            ? t.catalog.statusBeta
            : t.catalog.statusAlpha,
    })),
    ...state.state.map((value) => ({
      key: "state" as const,
      value,
      label: value === "verified" ? t.catalog.stateVerified : t.catalog.stateUnverified,
    })),
    ...state.genre.map((value) => ({
      key: "genre" as const,
      value,
      label: t.catalog.genres[value],
    })),
    ...state.source.map((value) => ({
      key: "source" as const,
      value,
      label: value === "open" ? t.catalog.sourceOpen : t.catalog.sourceClosed,
    })),
    ...state.features.map((value) => ({
      key: "features" as const,
      value,
      label: value === "yes" ? t.catalog.featuresYes : t.catalog.featuresNo,
    })),
    ...state.tested.map((value) => ({
      key: "tested" as const,
      value,
      label:
        value === "pass"
          ? t.catalog.testedPass
          : value === "fail"
            ? t.catalog.testedFail
            : t.catalog.testedUntested,
    })),
  ];

  const removeFilter = (key: SectionFilterKeys, value: string) => {
    const values = (state[key] as string[]).filter((item) => item !== value);
    commit({ ...state, [key]: values } as CatalogState);
  };

  const panel = (
    <FilterPanel
      state={state}
      scope={scope}
      scopePlatforms={scopePlatforms}
      systems={systems}
      onToggle={commit}
      onClear={clear}
      canClear={canClear}
      filterCount={filterCount}
    />
  );

  return (
    <div className="flex w-full flex-col gap-4 lg:grid lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-start lg:gap-6">
      <div className="flex w-full min-w-0 flex-col gap-4">
        <form
          className="flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2 transition-colors focus-within:border-accent-hover focus-within:ring-2 focus-within:ring-ring/50"
          role="search"
          onSubmit={(event) => event.preventDefault()}
        >
          <Search className="size-4 shrink-0 text-muted" aria-hidden="true" />
          <input
            type="search"
            value={draft}
            maxLength={MAX_QUERY_LENGTH}
            onChange={(event) => setDraft(event.target.value)}
            placeholder={t.catalog.searchPlaceholder}
            aria-label={t.catalog.searchPlaceholder}
            className="h-10 w-full bg-transparent text-sm text-foreground placeholder:text-muted focus:outline-none"
          />
          {draft && (
            <button
              type="button"
              onClick={() => setDraft("")}
              className="inline-flex size-9 shrink-0 items-center justify-center rounded-md text-muted transition-colors hover:bg-surface-2 hover:text-foreground"
              aria-label={t.catalog.clearSearch}
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          )}
        </form>

        <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-muted">
          <p aria-live="polite">
            {t.catalog.showingRange(pageResult.from, pageResult.to, pageResult.total)}
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label={
                filterCount > 0
                  ? `${t.catalog.filterPanel} (${filterCount})`
                  : t.catalog.filterPanel
              }
              className="inline-flex min-h-10 items-center gap-1.5 rounded-md border border-border bg-surface px-3 py-2 text-sm text-foreground transition-colors duration-150 hover:border-accent-hover lg:hidden"
            >
              <SlidersHorizontal className="size-4" aria-hidden="true" />
              <span>{t.catalog.filterPanel}</span>
              {filterCount > 0 && (
                <span
                  className="rounded-full bg-accent px-1.5 text-xs font-medium text-accent-contrast"
                  aria-hidden="true"
                >
                  {filterCount}
                </span>
              )}
            </button>
            <label className="flex items-center gap-1.5">
              <span className="hidden sm:inline">{t.catalog.sortLabel}</span>
              <select
                value={state.sort}
                onChange={(event) =>
                  commit({ ...state, sort: event.target.value as SortKey, page: 1 })
                }
                aria-label={t.catalog.sortLabel}
                className="h-10 rounded-md border border-border bg-surface px-3 text-sm text-foreground focus-visible:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
              >
                {SORT_OPTIONS.map(([value, labelKey]) => (
                  <option key={value} value={value}>
                    {t.catalog[labelKey]}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {filterChips.length > 0 && (
          <div
            role="group"
            aria-label={t.catalog.activeFilters}
            className="flex flex-wrap items-center gap-1.5"
          >
            <span className="text-xs font-medium text-muted">{t.catalog.activeFilters}:</span>
            {filterChips.map((chip) => (
              <button
                key={`${chip.key}:${chip.value}`}
                type="button"
                onClick={() => removeFilter(chip.key, chip.value)}
                className="inline-flex min-h-9 items-center gap-1 rounded-full border border-accent/40 bg-[color-mix(in_oklab,var(--accent)_10%,transparent)] px-3 py-1.5 text-xs text-foreground transition-colors duration-150 hover:border-accent hover:bg-[color-mix(in_oklab,var(--accent)_16%,transparent)]"
              >
                {chip.label}
                <X className="size-3 text-muted" aria-hidden="true" />
                <span className="sr-only">{t.catalog.clearFilters}</span>
              </button>
            ))}
            <button
              type="button"
              onClick={clear}
              className="ml-1 text-xs text-link transition-colors duration-150 hover:text-link-hover"
            >
              {t.catalog.clearAll}
            </button>
          </div>
        )}

        <div ref={gridRef} className="flex scroll-mt-24 flex-col gap-6">
          <h2 ref={resultsHeadingRef} tabIndex={-1} className="sr-only">
            {t.catalog.resultsHeading}
          </h2>
          {results.length > 0 ? (
            <>
              <ul className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-3">
                {pageResult.items.map((port, index) => (
                  <li key={port.id} className="flex">
                    <PortTile
                      className="w-full"
                      port={port}
                      testStatus={testStatuses[port.id]}
                      stars={stars[port.id]}
                      system={(originalSystems[port.id] ?? []).find((s) => s !== "Unknown")}
                      eager={index < 2}
                    />
                  </li>
                ))}
              </ul>
              <Pagination
                page={pageResult.page}
                pageCount={pageResult.pageCount}
                hrefFor={pageHref}
              />
            </>
          ) : (
            <div
              aria-live="polite"
              className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-border bg-surface px-6 py-12 text-center"
            >
              <div
                className="flex size-11 items-center justify-center rounded-full bg-surface-2 text-muted"
                aria-hidden="true"
              >
                <Search className="size-5" />
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-sm font-medium text-foreground">
                  {t.catalog.empty}
                </p>
                <p className="text-sm text-muted">{t.catalog.emptyHelp}</p>
              </div>
              {canClear && (
                <button
                  type="button"
                  onClick={clear}
                  className="rounded-full border border-border px-4 py-2 text-sm text-accent-fg transition-colors duration-150 hover:border-accent-hover hover:text-accent-hover"
                >
                  {hasQuery && !hasActiveFilters(state)
                    ? t.catalog.clearSearch
                    : t.catalog.clearFilters}
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      <aside aria-label={t.catalog.filterPanel} className="hidden lg:block">
        <div className="rounded-lg lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto lg:overscroll-contain lg:pr-1">
          {panel}
        </div>
      </aside>

      <Dialog.Root open={drawerOpen} onOpenChange={setDrawerOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-40 bg-background/70 lg:hidden" />
          <Dialog.Content className="opg-drawer-content fixed inset-y-0 right-0 z-50 flex w-full max-w-sm flex-col border-l border-border bg-background focus:outline-none lg:hidden">
            <Dialog.Description className="sr-only">{t.catalog.filterPanel}</Dialog.Description>
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <Dialog.Title className="flex items-center gap-1.5 text-base font-semibold tracking-tight">
                <SlidersHorizontal className="size-4" aria-hidden="true" />
                {t.catalog.filterPanel}
                {filterCount > 0 && (
                  <span className="rounded-full bg-accent px-2 text-xs font-medium text-accent-contrast">
                    {filterCount}
                  </span>
                )}
              </Dialog.Title>
              <Dialog.Close
                className="inline-flex size-10 items-center justify-center rounded-md text-muted transition-colors hover:bg-surface-2 hover:text-foreground"
                aria-label={t.common.closeMenu}
              >
                <X className="size-5" aria-hidden="true" />
              </Dialog.Close>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4">{panel}</div>
            <div className="flex flex-col gap-2 border-t border-border px-4 py-3">
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-accent px-4 text-sm font-medium text-accent-contrast transition-colors duration-150 hover:bg-accent-hover"
              >
                {t.catalog.viewResults(total)}
              </button>
              {canClear && (
                <button
                  type="button"
                  onClick={clear}
                  className="text-center text-sm text-link transition-colors hover:text-link-hover"
                >
                  {t.catalog.clearFilters}
                </button>
              )}
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}

type SortLabelKey = "sortRelevance" | "sortTitle" | "sortTitleDesc" | "sortNewest" | "sortStars";

const PAGER_BASE =
  "inline-flex h-11 min-w-11 items-center justify-center rounded-md border px-3 text-sm transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-50";
const PAGER_INACTIVE =
  "border-border bg-surface text-muted hover:border-accent-hover hover:text-foreground disabled:hover:border-border disabled:hover:text-muted";
const PAGER_ACTIVE =
  "border-accent bg-accent text-accent-contrast hover:border-accent hover:text-accent-contrast";

function Pagination({
  page,
  pageCount,
  hrefFor,
}: {
  page: number;
  pageCount: number;
  hrefFor: (page: number) => string;
}) {
  const t = useT();
  if (pageCount <= 1) return null;
  const items = pageWindow(page, pageCount);

  const link = (target: number, label: ReactNode, active: boolean, disabled: boolean, aria: string) => {
    if (disabled) {
      return (
        <span
          key={`disabled-${target}-${aria}`}
          aria-disabled="true"
          className={cn(PAGER_BASE, PAGER_INACTIVE, "cursor-not-allowed opacity-50")}
        >
          {label}
        </span>
      );
    }
    return (
      <Link
        key={`page-${target}-${aria}`}
        href={hrefFor(target)}
        aria-current={active ? "page" : undefined}
        aria-label={aria}
        className={cn(PAGER_BASE, active ? PAGER_ACTIVE : PAGER_INACTIVE)}
      >
        {label}
      </Link>
    );
  };

  return (
    <>
      <nav
        aria-label={t.catalog.pagination}
        className="hidden flex-wrap items-center justify-center gap-1.5 sm:flex"
      >
        {link(page - 1, t.catalog.previous, false, page <= 1, t.catalog.previous)}
        {items.map((item, index) =>
          item === "…" ? (
            <span key={`gap-${index}`} aria-hidden="true" className="px-1 text-muted">
              …
            </span>
          ) : (
            link(item, item, item === page, false, t.catalog.goToPage(item))
          ),
        )}
        {link(page + 1, t.catalog.next, false, page >= pageCount, t.catalog.next)}
      </nav>
      <nav
        aria-label={t.catalog.pagination}
        className="flex items-center justify-center gap-2 sm:hidden"
      >
        {link(page - 1, t.catalog.previous, false, page <= 1, t.catalog.previous)}
        <span className="min-w-16 text-center font-mono text-sm text-muted" aria-current="page">
          {page} / {pageCount}
        </span>
        {link(page + 1, t.catalog.next, false, page >= pageCount, t.catalog.next)}
      </nav>
    </>
  );
}

const SORT_OPTIONS: [SortKey, SortLabelKey][] = [
  ["relevance", "sortRelevance"],
  ["title", "sortTitle"],
  ["title-desc", "sortTitleDesc"],
  ["newest", "sortNewest"],
  ["stars", "sortStars"],
];

function Chip({ active, onClick, label }: { active: boolean; onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "min-h-10 rounded-full border border-border px-3.5 py-2 text-sm text-muted transition-colors duration-150 hover:border-accent-hover hover:text-foreground",
        active &&
          "border-accent bg-[color-mix(in_oklab,var(--accent)_12%,transparent)] text-foreground hover:border-accent hover:text-foreground",
      )}
    >
      {label}
    </button>
  );
}

function FilterSection({
  title,
  defaultOpen = false,
  children,
}: {
  title: string;
  defaultOpen?: boolean;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="rounded-lg border border-border bg-surface">
      <h3>
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          className="flex min-h-11 w-full items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-foreground transition-colors duration-150 hover:bg-surface-2"
        >
          <span>{title}</span>
          <ChevronDown
            className={cn(
              "size-4 shrink-0 text-muted transition-transform duration-150",
              open && "rotate-180",
            )}
            aria-hidden="true"
          />
        </button>
      </h3>
      {open && (
        <div className="flex flex-col gap-3 border-t border-border px-3 py-3">{children}</div>
      )}
    </div>
  );
}

function ChipGroup({
  label,
  values,
  selected,
  onToggle,
  hideLabel = false,
}: {
  label: string;
  values: [string, string][];
  selected: string[];
  onToggle: (value: string) => void;
  hideLabel?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1.5" role="group" aria-label={label}>
      {!hideLabel && <p className="text-xs text-muted">{label}</p>}
      <div className="flex flex-wrap gap-1.5">
        {values.map(([value, chipLabel]) => (
          <Chip
            key={value}
            active={selected.includes(value)}
            onClick={() => onToggle(value)}
            label={chipLabel}
          />
        ))}
      </div>
    </div>
  );
}

function FilterPanel({
  state,
  scope,
  scopePlatforms,
  systems,
  onToggle,
  onClear,
  canClear,
  filterCount,
}: {
  state: CatalogState;
  scope: CatalogScope;
  scopePlatforms: readonly import("@/lib/ports/schema").PlatformKey[];
  systems: string[];
  onToggle: (next: CatalogState) => void;
  onClear: () => void;
  canClear: boolean;
  filterCount: number;
}) {
  const t = useT();
  const [showAllSystems, setShowAllSystems] = useState(false);
  const visibleSystems = showAllSystems
    ? systems
    : systems.filter((system, index) => index < 8 || state.system.includes(system));
  const toggle = (key: keyof CatalogState, value: string) => {
    const list = state[key] as string[];
    onToggle({ ...state, [key]: toggleValue(list, value), page: 1 });
  };

  return (
    <section aria-label={t.catalog.filterPanel} className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-sm font-semibold tracking-tight">
          {t.catalog.filterPanel}
          {filterCount > 0 && <span className="text-muted"> ({filterCount})</span>}
        </h2>
        {canClear && (
          <button
            type="button"
            onClick={onClear}
            className="text-xs text-link transition-colors hover:text-link-hover"
          >
            {t.catalog.clearFilters}
          </button>
        )}
      </div>

      <FilterSection title={t.catalog.filterPlatform} defaultOpen>
        {scope !== "android" && (
          <ChipGroup
            label={t.catalog.filterPlatform}
            values={scopePlatforms.map((platform) => [platform, t.platforms[platform]])}
            selected={state.platform}
            onToggle={(value) => toggle("platform", value)}
            hideLabel
          />
        )}
      </FilterSection>

      <FilterSection title={t.catalog.filterSystem} defaultOpen>
        <ChipGroup
          label={t.catalog.filterSystem}
          values={visibleSystems.map((system) => [system, system])}
          selected={state.system}
          onToggle={(value) => toggle("system", value)}
          hideLabel
        />
        {systems.length > 8 && (
          <button
            type="button"
            onClick={() => setShowAllSystems((value) => !value)}
            aria-expanded={showAllSystems}
            className="min-h-9 w-fit text-xs font-medium text-accent-fg underline-offset-4 hover:text-accent-hover hover:underline"
          >
            {showAllSystems ? "−" : "+"} {systems.length}
          </button>
        )}
      </FilterSection>

      <FilterSection title={t.catalog.filterTechnique}>
        <ChipGroup
          label={t.catalog.filterTechnique}
          values={[
            ["decompilation", t.portTypes.decompilation],
            ["recompilation", t.portTypes.recompilation],
            ["reimplementation", t.portTypes.reimplementation],
            ["source-port", t.portTypes["source-port"]],
            ["runtime-port", t.portTypes["runtime-port"]],
          ]}
          selected={state.technique}
          onToggle={(value) => toggle("technique", value)}
          hideLabel
        />
      </FilterSection>

      <FilterSection title={t.catalog.filterStatus}>
        <ChipGroup
          label={t.catalog.filterStatus}
          values={[
            ["stable", t.catalog.statusStable],
            ["beta", t.catalog.statusBeta],
            ["alpha", t.catalog.statusAlpha],
          ]}
          selected={state.status}
          onToggle={(value) => toggle("status", value)}
          hideLabel
        />
        <ChipGroup
          label={t.catalog.filterState}
          values={[
            ["verified", t.catalog.stateVerified],
            ["unverified", t.catalog.stateUnverified],
          ]}
          selected={state.state}
          onToggle={(value) => toggle("state", value)}
        />
      </FilterSection>

      <FilterSection title={t.catalog.filterGenre}>
        <ChipGroup
          label={t.catalog.filterGenre}
          values={GENRE_OPTIONS.map((value) => [value, t.catalog.genres[value]])}
          selected={state.genre}
          onToggle={(value) => toggle("genre", value)}
          hideLabel
        />
      </FilterSection>

      <FilterSection title={t.catalog.filterSource}>
        <ChipGroup
          label={t.catalog.filterSource}
          values={[
            ["open", t.catalog.sourceOpen],
            ["closed", t.catalog.sourceClosed],
          ]}
          selected={state.source}
          onToggle={(value) => toggle("source", value)}
          hideLabel
        />
      </FilterSection>

      <FilterSection title={t.catalog.filterFeatures}>
        <ChipGroup
          label={t.catalog.filterFeatures}
          values={[
            ["yes", t.catalog.featuresYes],
            ["no", t.catalog.featuresNo],
          ]}
          selected={state.features}
          onToggle={(value) => toggle("features", value)}
          hideLabel
        />
      </FilterSection>

      <FilterSection title={t.catalog.filterTested}>
        <ChipGroup
          label={t.catalog.filterTested}
          values={[
            ["pass", t.catalog.testedPass],
            ["fail", t.catalog.testedFail],
            ["untested", t.catalog.testedUntested],
          ]}
          selected={state.tested}
          onToggle={(value) => toggle("tested", value)}
          hideLabel
        />
      </FilterSection>
    </section>
  );
}

const GENRE_OPTIONS: GenreValue[] = [
  "platformer",
  "action-adventure",
  "rpg",
  "racing",
  "strategy",
  "shooter",
  "fighting",
  "sports",
  "simulation",
  "open-world",
  "puzzle",
  "music",
];

type SectionFilterKeys =
  | "platform"
  | "status"
  | "state"
  | "technique"
  | "system"
  | "genre"
  | "source"
  | "features"
  | "tested";

export type {
  CatalogScope,
  CatalogState,
  FeaturesValue,
  GenreValue,
  SortKey,
  SourceValue,
  StateValue,
  StatusValue,
  TechniqueValue,
  TestedValue,
  SectionFilterKeys,
};
