import { cacheLife, cacheTag } from "next/cache";

export const PARTNERS_TAG = "partners";

const API_URL = (process.env.API_URL || "http://localhost:5000").replace(/\/$/, "");

export type PublicPartner = {
  id: string;
  name: string;
  description: string;
  websiteUrl: string;
  order: number;
  isActive: boolean;
  /** Same-origin "/api/v1/partners/<id>/logo?v=<n>" or null when no logo has been uploaded. */
  logoUrl: string | null;
};

export type PartnersResult = {
  items: PublicPartner[];
  /** True whenever the latest request to the API failed, even if `items` holds an older list. */
  error: boolean;
  /** True when `items` is the last list loaded successfully, shown because the latest request failed. */
  stale: boolean;
};

type FetchResult =
  | { ok: true; items: PublicPartner[] }
  | { ok: false; reason: string };

/**
 * Active partners for the Home page, in their display order (Admin → Partners, MongoDB `partners`).
 * Cached for a few minutes and refreshed immediately when an admin changes a partner (app/admin/partners/actions.ts).
 * When the API fails, `error` is true; the last list this server loaded is still returned (with `stale: true`)
 * so a short API outage does not empty the section.
 */
export async function getPartners(): Promise<PartnersResult> {
  const res = await fetchPartners();
  if (res.ok) {
    if (outage) console.info("[partners] The partner list loads from the API again.");
    outage = null;
    lastGood = res.items;
    return { items: res.items, error: false, stale: false };
  }
  // An outage is handled (the section shows the last list or a short note), so it is reported once when it
  // starts, and again only if its cause changes (e.g. API down → API up but MongoDB down), not on every retry.
  if (outage?.reason !== res.reason) {
    outage = { reason: res.reason };
    console.warn(
      `[partners] Could not load the partner list from ${API_URL}/api/v1/partners (${res.reason}). ` +
        (lastGood ? "Showing the last loaded list." : "The Partners section shows a short note instead.") +
        " It reloads automatically once the API and MongoDB are up.",
    );
  }
  return lastGood ? { items: lastGood, error: true, stale: true } : { items: [], error: true, stale: false };
}

// Last list loaded successfully by this server process, and the outage currently reported (null while healthy).
let lastGood: PublicPartner[] | null = null;
let outage: { reason: string } | null = null;

async function fetchPartners(): Promise<FetchResult> {
  "use cache";
  cacheTag(PARTNERS_TAG);
  // A failure is cached only briefly, so the section recovers within ~10 s once the API is reachable again,
  // without calling a down API on every render (the "seconds" profile would retry after 1 s).
  const failed = (reason: string): FetchResult => {
    cacheLife({ stale: 30, revalidate: 10, expire: 60 });
    return { ok: false, reason };
  };
  try {
    const res = await fetch(`${API_URL}/api/v1/partners`, { signal: AbortSignal.timeout(4000) });
    if (res.status === 503) return failed("HTTP 503: the API is running but not connected to MongoDB");
    if (!res.ok) return failed(`HTTP ${res.status}`);
    const json = (await res.json()) as { success?: boolean; data?: { items?: unknown } };
    if (!Array.isArray(json.data?.items)) return failed("unexpected response: data.items is not a list");
    cacheLife("minutes");
    return { ok: true, items: json.data.items as PublicPartner[] };
  } catch (e) {
    return failed(describeError(e));
  }
}

// fetch() reports a refused connection as "fetch failed" with the real reason in `cause`.
function describeError(e: unknown): string {
  if (!(e instanceof Error)) return String(e);
  if (e.name === "TimeoutError") return "no answer within 4 s";
  const cause = e.cause as { code?: string; message?: string; errors?: { code?: string }[] } | undefined;
  const code = cause?.code ?? cause?.errors?.[0]?.code;
  if (code === "ECONNREFUSED") return "connection refused: the API is not running";
  return code ?? cause?.message ?? e.message;
}
