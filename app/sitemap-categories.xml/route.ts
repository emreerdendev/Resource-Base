import { sitemapResponse } from "@/lib/sitemaps";

// Rendered once and refreshed by the Sanity webhook's tags; a week as a safety net.
export const revalidate = 604800;

export const GET = () => sitemapResponse("categories");
