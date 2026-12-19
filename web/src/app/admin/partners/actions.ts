"use server";

import { updateTag } from "next/cache";
import { PARTNERS_TAG } from "@/lib/partners";

// Called by Admin → Partners after every change saved through the API, so the Home page shows it on the next
// request instead of serving the cached list. Only expires a cache entry (no data is written), so it is safe to expose.
export async function refreshPartners() {
  updateTag(PARTNERS_TAG);
}
