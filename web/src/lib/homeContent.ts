import { cacheLife, cacheTag } from "next/cache";
import { mergeHomeContent, type HomeContent } from "@/data/home";

export const HOME_CONTENT_TAG = "home-content";

// Server-side base URL of the API (same variable next.config.ts uses for the /api/v1 rewrite).
const API_URL = (process.env.API_URL || "http://localhost:5000").replace(/\/$/, "");

/**
 * Home page content managed in Admin → Homepage, merged over the defaults in src/data/home.ts.
 * Cached for a few minutes and refreshed immediately when an admin saves (see app/admin/content/actions.ts).
 * If the API is unreachable or nothing has been saved yet, the defaults are used, so the page never breaks.
 */
export async function getHomeContent(): Promise<HomeContent> {
  "use cache";
  cacheTag(HOME_CONTENT_TAG);
  cacheLife("minutes");
  try {
    const res = await fetch(`${API_URL}/api/v1/content/home`, { signal: AbortSignal.timeout(4000) });
    if (!res.ok) return mergeHomeContent(null);
    const json = (await res.json()) as { data?: { content?: unknown } };
    return mergeHomeContent(json.data?.content);
  } catch {
    return mergeHomeContent(null);
  }
}
