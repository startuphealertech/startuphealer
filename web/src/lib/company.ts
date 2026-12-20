import { cacheLife, cacheTag } from "next/cache";
import { mergeCompany, type CompanyDetails } from "@/data/company";

export const COMPANY_TAG = "company";

// Server-side base URL of the API (same variable next.config.ts uses for the /api/v1 rewrite).
const API_URL = (process.env.API_URL || "http://localhost:5000").replace(/\/$/, "");

export type Company = CompanyDetails & {
  /** Same-origin "/api/v1/content/company/logo?v=<n>", or null to use the built-in logo. */
  logoUrl: string | null;
};

/**
 * Company details for the footer (Admin → Company Details), merged over the defaults in src/data/company.ts.
 * Cached for a few minutes and refreshed immediately when an admin saves (app/admin/settings/actions.ts).
 * If the API is unreachable or nothing has been saved yet, the defaults are used.
 */
export async function getCompany(): Promise<Company> {
  "use cache";
  cacheTag(COMPANY_TAG);
  try {
    const res = await fetch(`${API_URL}/api/v1/content/company`, { signal: AbortSignal.timeout(4000) });
    if (!res.ok) throw new Error(`API ${res.status}`);
    const json = (await res.json()) as { data?: { content?: unknown; logoUrl?: string | null } };
    cacheLife("minutes");
    return { ...mergeCompany(json.data?.content), logoUrl: json.data?.logoUrl ?? null };
  } catch {
    // Only cache the fallback briefly so saved details show again as soon as the API is reachable.
    cacheLife("seconds");
    return { ...mergeCompany(null), logoUrl: null };
  }
}
