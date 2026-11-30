"use client";

import { useState } from "react";
import { Check, Share2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { GithubIcon } from "@/components/brand-icons";
import { Button } from "@/components/ui/button";
import { track } from "@/lib/analytics";
import { siteName, siteUrl } from "@/lib/site";

const REPO_URL = "https://github.com/emreerdendev/Resource-Base";

/** Shown once a suggestion is sent: star the project or share the site. */
export function SharePrompt() {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);

  async function share() {
    track("share", { content_type: "site" });
    if (navigator.share) {
      try {
        await navigator.share({ title: siteName, url: siteUrl });
      } catch {
        /* user cancelled */
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(siteUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* ignore */
    }
  }

  return (
    <div
      role="status"
      className="flex flex-col gap-3 rounded-xl border border-primary/30 bg-primary/5 p-4 sm:flex-row sm:items-center sm:justify-between"
    >
      <div>
        <p className="text-sm font-semibold">{t("sharePrompt.title")}</p>
        <p className="mt-0.5 text-sm text-muted-foreground">{t("sharePrompt.body")}</p>
      </div>
      <div className="flex shrink-0 flex-wrap gap-2">
        <Button asChild variant="outline" size="sm">
          <a href={REPO_URL} target="_blank" rel="noopener noreferrer">
            <GithubIcon />
            {t("footer.source")}
          </a>
        </Button>
        <Button type="button" variant="outline" size="sm" onClick={share}>
          {copied ? <Check className="text-emerald-500" /> : <Share2 />}
          {copied ? t("resource.linkCopied") : t("resource.share")}
        </Button>
      </div>
    </div>
  );
}
