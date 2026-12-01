"use server";

import { updateTag } from "next/cache";
import { HOME_CONTENT_TAG } from "@/lib/homeContent";

// Called by Admin → Homepage after the content was saved through the API, so the next
// home page request fetches fresh content instead of serving the cached copy.
// Only expires a cache entry (no data is written here), so it is safe to expose.
export async function refreshHomeContent() {
  updateTag(HOME_CONTENT_TAG);
}
