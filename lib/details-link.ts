import type { MouseEvent } from "react";

/**
 * Click handler for a card's link to its detail page: a plain click opens the
 * quick view instead, while new-tab clicks (and crawlers) use the link.
 */
export const openInstead = (open: () => void) => (e: MouseEvent<HTMLAnchorElement>) => {
  if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  open();
};
