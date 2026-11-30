"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";

/** GA4 events for clicks on the project's own outside links. */
const EVENTS: [prefix: string, event: string][] = [
  ["https://github.com/emreerdendev/Resource-Base/issues", "report_issue_click"],
  ["https://github.com/emreerdendev/Resource-Base", "github_click"],
  ["https://github.com/sponsors/", "sponsor_click"],
  ["https://www.buymeacoffee.com/", "coffee_click"],
  ["https://discord.gg/", "discord_click"],
];

/** One listener for the whole page, so the links themselves stay plain. */
export function LinkEvents() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const href = (e.target as Element | null)?.closest?.("a")?.href;
      const match = href && EVENTS.find(([prefix]) => href.startsWith(prefix));
      if (match) track(match[1]);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
