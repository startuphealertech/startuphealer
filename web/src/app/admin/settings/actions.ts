"use server";

import { updateTag } from "next/cache";
import { COMPANY_TAG } from "@/lib/company";

// Called by Admin → Company Details after a save through the API, so the website footer shows the new details on the
// next request instead of the cached copy. Only expires a cache entry (no data is written), so it is safe to expose.
export async function refreshCompany() {
  updateTag(COMPANY_TAG);
}
