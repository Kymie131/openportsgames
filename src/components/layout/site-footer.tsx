"use client";

import { LocalizedLink as Link } from "@/components/i18n/localized-link";
import { GithubMark } from "@/components/platforms/github-mark";
import { useT } from "@/lib/i18n/use-i18n";
import { assetPath } from "@/lib/utils";
import { Container } from "./container";

const FOOTER_GROUPS = [
  {
    group: "catalog" as const,
    items: [
      { href: "/", key: "home" as const },
      { href: "/ports", key: "ports" as const },
      { href: "/pc", key: "pc" as const },
      { href: "/android", key: "android" as const },
      { href: "/console", key: "console" as const },
      { href: "/emulators", key: "emulators" as const },
      { href: "/tools", key: "tools" as const },
    ],
  },
  {
    group: "project" as const,
    items: [
      { href: "/testing", key: "testing" as const },
      { href: "/guides", key: "guides" as const },
      { href: "/missing", key: "missingPorts" as const },
      { href: "/submit", key: "submit" as const },
    ],
  },
  {
    group: "site" as const,
    items: [
      { href: "/support", key: "support" as const },
      { href: "/about", key: "about" as const },
      { href: "/legal", key: "legal" as const },
      { href: "/privacy", key: "privacy" as const },
      { href: "/terms", key: "terms" as const },
    ],
  },
] as const;

export function SiteFooter() {
  const t = useT();

  return (
    <footer className="border-t border-border">
      <Container className="flex flex-col gap-8 py-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:justify-between">
          <div className="max-w-sm space-y-3">
            <Link href="/" className="inline-flex w-fit items-center" aria-label="OpenPortsGames">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={assetPath("/logos/brand/openportsgames-transparent.png")}
                alt="OpenPortsGames"
                width={168}
                height={36}
                loading="lazy"
                decoding="async"
                className="h-7 w-auto"
              />
            </Link>
            <p className="text-sm leading-6 text-muted">{t.footer.about}</p>
          </div>
          <div className="grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-3 lg:min-w-[26rem] lg:gap-x-12">
            {FOOTER_GROUPS.map((group) => (
              <div key={group.group} className="flex flex-col gap-2">
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
                  {t.footer.groups[group.group]}
                </p>
                <nav aria-label={t.footer.groups[group.group]} className="flex flex-col gap-1.5">
                  {group.items.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="w-fit text-sm leading-6 text-accent-fg underline-offset-4 hover:text-accent-hover hover:underline"
                    >
                      {t.nav[item.key]}
                    </Link>
                  ))}
                </nav>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-1.5 border-t border-border pt-6 text-xs leading-5 text-muted">
          <p>{t.footer.licenses}</p>
          <p>{t.footer.notAffiliated}</p>
          <a
            href="https://github.com/Kymie131/openportsgames"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-1.5 text-accent-fg underline-offset-4 hover:text-accent-hover hover:underline"
          >
            <GithubMark className="size-3.5" aria-hidden="true" />
            {t.footer.editOnGitHub}
          </a>
        </div>
      </Container>
    </footer>
  );
}
