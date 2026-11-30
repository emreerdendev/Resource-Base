"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/components/auth/auth-provider";
import { SOCIAL_ICONS } from "@/components/social-icons";
import { useCompanyTracker } from "@/components/company-tracker-provider";
import { useCvLikes } from "@/components/cv-likes-provider";
import { useFavorites } from "@/components/favorites-provider";
import { ResourceGrid } from "@/components/resource-grid";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { contributorTier } from "@/lib/contributor-tier";
import { initial } from "@/lib/initial";
import { socialEntries } from "@/lib/social-links";
import { loadMyCv } from "@/lib/my-cv";
import { useSubmissions } from "@/lib/submissions";
import type { PublicProfile, Resource } from "@/lib/types";
import type { ContributionCounts } from "@/lib/contributions";
import { cn } from "@/lib/utils";
import {
  ArrowRight,
  Award,
  BriefcaseBusiness,
  Eye,
  EyeOff,
  Heart,
  Mail,
  Pencil,
  Send,
  Star,
} from "lucide-react";
import { NavLink as Link } from "@/components/nav-link";
import { useTranslation } from "react-i18next";

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="grid size-9 place-items-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
    >
      {children}
    </a>
  );
}

export function PublicProfileView({
  profile,
  resources,
  counts,
  publicEmail,
}: {
  profile: PublicProfile;
  /** The resources they added, shown as cards. */
  resources: Resource[];
  /** Every contribution, by kind (same rules as the Contributions page). */
  counts: ContributionCounts;
  /** The owner's email, only when they made it public. */
  publicEmail: string | null;
}) {
  const { t } = useTranslation();
  const { user } = useAuth();
  const isOwner = user?.id === profile.id;
  const name = profile.full_name || `@${profile.username}`;
  // Gamification: tier badge based on accepted contributions of any kind.
  const contributions = counts.total;
  const tier = contributorTier(contributions);
  const breakdown = [
    counts.resources && t("contributions.resources", { count: counts.resources }),
    counts.companies && t("contributions.companies", { count: counts.companies }),
    counts.edits && t("contributions.edits", { count: counts.edits }),
    counts.cvs && t("contributions.cv"),
  ].filter(Boolean);

  // Email display: the owner always sees their own (from the session) with an
  // eye/eye-off marking whether it's public; other visitors see it only if the
  // owner opted in (read on the server, never sent otherwise).
  const email = isOwner ? (user?.email ?? null) : publicEmail;

  return (
    <div className="mx-auto max-w-4xl">
      {/* Header */}
      <div className="flex flex-col items-center gap-4 text-center">
        <span className="relative grid size-20 place-items-center rounded-full text-2xl font-semibold text-foreground">
          <span className="grid size-full place-items-center overflow-hidden rounded-full border border-border bg-muted">
            {profile.avatar_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img decoding="async" src={profile.avatar_url} alt={profile.username} className="size-full object-cover" />
            ) : (
              initial(profile.full_name || profile.username)
            )}
          </span>
        </span>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{name}</h1>
          <p className="text-muted-foreground">@{profile.username}</p>
          {email && (
            <p className="mt-1 inline-flex items-start gap-1.5 text-sm text-muted-foreground">
              {!isOwner && <Mail className="mt-0.5 size-3.5" />}
              <span className="relative">
                {email}
                {/* Owner-only visibility marker, pinned to the top-right. */}
                {isOwner && (
                  <span
                    className="absolute -top-1 right-[-18px] text-muted-foreground"
                    title={
                      profile.show_email
                        ? t("profile.emailPublic")
                        : t("profile.emailHidden")
                    }
                  >
                    {profile.show_email ? (
                      <Eye className="size-4" />
                    ) : (
                      <EyeOff className="size-4" />
                    )}
                  </span>
                )}
              </span>
            </p>
          )}
          {tier && (
            <div className="mt-2 flex items-center justify-center">
              <Badge variant="outline" className={cn("gap-1", tier.className)}>
                <Award className="size-3" />
                {t(tier.labelKey)} · {t("contributor.count", { count: contributions })}
              </Badge>
            </div>
          )}
        </div>
        {isOwner && (
          <Button asChild size="sm" variant="outline">
            <Link href="/profile/edit">
              <Pencil className="size-3.5" /> {t("profile.editTitle")}
            </Link>
          </Button>
        )}
        {profile.bio && (
          <p className="max-w-md text-balance text-sm text-muted-foreground">
            {profile.bio}
          </p>
        )}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {socialEntries(profile.social_links).map(([p, href]) => {
            const Icon = SOCIAL_ICONS[p.id];
            return (
              <SocialLink key={p.id} href={href} label={p.id === "website" ? t("profile.website") : p.label}>
                <Icon className="size-4" />
              </SocialLink>
            );
          })}
        </div>
      </div>

      {/* Owner shortcuts to their private activity. */}
      {isOwner && <OwnerActivity />}

      {/* Contributions */}
      <div className="mt-12">
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          {t("profile.contributions", { count: contributions })}
        </h2>
        {contributions > 0 && (
          <p className="mb-4 text-sm text-muted-foreground">{breakdown.join(" · ")}</p>
        )}
        {contributions === 0 ? (
          <p className="py-10 text-center text-muted-foreground">
            {t("profile.noContributions")}
          </p>
        ) : (
          resources.length > 0 && <ResourceGrid resources={resources} />
        )}
      </div>

    </div>
  );
}

/**
 * The owner's own lists, with live counts — same order as the account menu:
 * favorite resources, applications, liked CVs, then submissions.
 */
function OwnerActivity() {
  const { t } = useTranslation();
  const favorites = useFavorites();
  const tracker = useCompanyTracker();
  const cvLikes = useCvLikes();
  const submissions = useSubmissions();
  // My Submissions lists the CV too, so it counts here as well.
  const { user } = useAuth();
  const userId = user?.id;
  const [cvCount, setCvCount] = useState<number | null>(null);
  useEffect(() => {
    if (!userId) return;
    let active = true;
    loadMyCv(userId)
      .then((cv) => active && setCvCount(cv ? 1 : 0))
      .catch(() => active && setCvCount(0));
    return () => {
      active = false;
    };
  }, [userId]);
  const cards = [
    { href: "/favorites", icon: Star, label: t("nav.favorites"), count: favorites.loading ? null : favorites.ids.length },
    { href: "/applications", icon: BriefcaseBusiness, label: t("nav.applications"), count: tracker.loading ? null : tracker.items.length },
    { href: "/liked-cvs", icon: Heart, label: t("nav.likedCvs"), count: cvLikes.loading ? null : cvLikes.likedIds.length },
    { href: "/submissions", icon: Send, label: t("nav.submissions"), count: submissions.loading || cvCount === null ? null : submissions.items.length + cvCount },
  ];
  return (
    <div className="mt-10 grid gap-3 sm:grid-cols-2">
      {cards.map(({ href, icon: Icon, label, count }) => (
        <Link
          key={href}
          href={href}
          className="group flex items-center gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/40"
        >
          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
            <Icon className="size-4" />
          </span>
          <span className="flex-1 font-medium">{label}</span>
          {count === null ? (
            <Skeleton className="h-6 w-6" />
          ) : (
            <span className="text-lg font-semibold tabular-nums">{count}</span>
          )}
          <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
        </Link>
      ))}
    </div>
  );
}
