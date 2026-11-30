"use client";

import { DiscordIcon, GithubIcon } from "@/components/brand-icons";
import { Separator } from "@/components/ui/separator";
import { PixelLinkStrip, type StripLink } from "@/components/ui/pixel-link-strip";
import { BookOpen, Boxes, CircleDot, CircleHelp, Globe, Heart, History, Info, Mail, Users } from "lucide-react";
import { NavLink } from "@/components/nav-link";
import { Fragment } from "react";
import { useTranslation } from "react-i18next";

const REPO_URL = "https://github.com/emreerdendev/Resource-Base";
const ISSUES_URL = "https://github.com/emreerdendev/Resource-Base/issues";
const SITE_URL = "https://emreerden.dev";
const SPONSOR_URL = "https://github.com/sponsors/emreerdendev";
const COFFEE_URL = "https://www.buymeacoffee.com/emreerdendev";
const COFFEE_IMAGE_URL = "https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png";
const COMMUNITY_NAME = "PSIBS!";
const COMMUNITY_FULL_NAME = "Product, Startup, Indie, Build, Software";
const DISCORD_URL = "https://discord.gg/2C8pYMVAw5";
const CONTACT_EMAIL = "emreerden@pm.me";

function Dot() {
  return (
    // Only between items on one line: the rows stack on phones.
    <span aria-hidden="true" className="hidden text-border sm:inline">
      •
    </span>
  );
}

// Stacked on phones (no dots), one line from sm up.
const rowClass = "flex flex-col items-center justify-center gap-1 sm:flex-row sm:flex-wrap sm:gap-x-2";

const linkClass =
  "inline-flex items-center gap-2 rounded-md px-2 py-1 outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring";

// The strip's plain links are only as tall as their text and its cards all
// h-7, so stacked rows look evenly spaced.
const plainLink =
  "inline-flex h-4 items-center gap-1.5 rounded-sm px-2 leading-none outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring";
const cardLink =
  "group inline-flex h-7 items-center gap-1.5 px-2.5 font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring";

/** Grid colours just off the page background of each theme. */
const STRIP_PALETTE = {
  light: { grid: "#f1f0f5", peak: "#cbc8d6" },
  dark: { grid: "#17161d", peak: "#3a3845" },
};

/** Site pages linked from the card. */
const PAGES = [
  { href: "/contributions", icon: Users, key: "footer.contributions" },
  { href: "/about", icon: Info, key: "footer.about" },
  { href: "/faq", icon: CircleHelp, key: "footer.faq" },
  { href: "/guides", icon: BookOpen, key: "footer.guides" },
  { href: "/changelog", icon: History, key: "footer.changelog" },
];

export function SiteFooter() {
  const { t } = useTranslation();

  // Grouped: contact, community, sponsorship.
  const authorGroups: StripLink[][] = [
    [
      {
        id: "site",
        href: SITE_URL,
        rel: "me author",
        className: plainLink,
        children: (
          <>
            <Globe className="size-4" aria-hidden="true" />
            emreerden.dev
          </>
        ),
      },
      {
        id: "mail",
        href: `mailto:${CONTACT_EMAIL}`,
        className: plainLink,
        children: (
          <>
            <Mail className="size-4" aria-hidden="true" />
            {CONTACT_EMAIL}
          </>
        ),
      },
    ],
    [
      {
        id: "discord",
        href: DISCORD_URL,
        title: `${t("footer.discord")} — ${COMMUNITY_FULL_NAME}`,
        className: `${cardLink} rounded-md bg-[#5865F2] text-white hover:bg-[#4752C4]`,
        children: (
          <>
            <DiscordIcon className="size-4 group-hover:animate-icon-wiggle motion-reduce:animate-none" />
            {COMMUNITY_NAME}
          </>
        ),
      },
    ],
    [
      {
        id: "sponsor",
        href: SPONSOR_URL,
        // Opaque hover colours: a translucent one would let the strip show
        // through and dim the text.
        className: `${cardLink} rounded-full border border-emerald-600/35 bg-emerald-50 text-emerald-800 hover:border-emerald-600/70 hover:bg-emerald-100 dark:border-emerald-500/30 dark:bg-emerald-950 dark:text-emerald-400 dark:hover:border-emerald-400/60 dark:hover:bg-emerald-900`,
        children: (
          <>
            <Heart
              className="size-4 fill-current transition-transform duration-200 group-hover:scale-110 motion-reduce:transition-none"
              aria-hidden="true"
            />
            {t("footer.sponsor")}
          </>
        ),
      },
      {
        id: "coffee",
        href: COFFEE_URL,
        className:
          "inline-flex h-7 rounded-md outline-none transition-transform duration-200 hover:scale-105 focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none motion-reduce:hover:scale-100",
        children: (
          // eslint-disable-next-line @next/next/no-img-element -- Buy Me a Coffee's own button image
          <img
            src={COFFEE_IMAGE_URL}
            alt="Buy Me a Coffee"
            width={217}
            height={60}
            loading="lazy"
            decoding="async"
            className="h-7 w-auto"
          />
        ),
      },
    ],
  ];

  return (
    <footer className="text-sm text-muted-foreground">
      <div className="flex flex-col gap-12 px-4 pb-8">
        <Separator className="mx-auto max-w-4xl" />
        <div className="mx-auto flex w-full max-w-4xl flex-col items-center gap-3 rounded-xl border border-border/60 bg-card/40 px-4 py-8 backdrop-blur-sm sm:px-6">
          {/* Brand */}
          <div className="flex items-center gap-2 text-foreground">
            <span className="grid size-7 place-items-center rounded-md bg-primary text-primary-foreground">
              <Boxes className="size-4" />
            </span>
            <span className="font-semibold">Resource Base</span>
          </div>
          <p className="max-w-lg text-center text-xs text-muted-foreground/80">{t("footer.tagline")}</p>

          {/* The site's own pages */}
          <nav
            aria-label={t("footer.siteLinks")}
            className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1"
          >
            {PAGES.map(({ href, icon: Icon, key }, i) => (
              <Fragment key={href}>
                {i > 0 && <Dot />}
                <NavLink href={href} className={linkClass}>
                  <Icon className="size-4" aria-hidden="true" />
                  <span>{t(key)}</span>
                </NavLink>
              </Fragment>
            ))}
          </nav>

          {/* Legal */}
          <div className={rowClass}>
            <NavLink href="/privacy" className={`${linkClass} text-xs`}>
              {t("footer.privacy")}
            </NavLink>
            <Dot />
            <NavLink href="/terms" className={`${linkClass} text-xs`}>
              {t("footer.terms")}
            </NavLink>
          </div>
          <p className="max-w-md text-center text-xs text-muted-foreground/80">{t("footer.disclaimer")}</p>

          {/* Project links */}
          <div className={rowClass}>
            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`${linkClass} text-primary`}
            >
              <GithubIcon />
              <span>{t("footer.source")}</span>
            </a>
            <Dot />
            <a href={ISSUES_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
              <CircleDot className="size-4" aria-hidden="true" />
              <span>{t("footer.reportIssue")}</span>
            </a>
          </div>
        </div>
      </div>

      {/* The author strip: full width on a faint, twinkling pixel grid. */}
      <PixelLinkStrip
        groups={authorGroups}
        label={t("footer.authorLabel")}
        className="border-y border-border"
        separatorClassName="text-border"
        gridProps={{ palette: STRIP_PALETTE }}
      />
    </footer>
  );
}
