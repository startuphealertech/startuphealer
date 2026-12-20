/**
 * Placeholder "logo" text for a partner without an uploaded logo:
 * an acronym name is shown whole ("ISFM", "NIMS"), otherwise the first letters of the first two words ("Poddar Incubation" → "PI").
 */
export function partnerInitials(name: string) {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 1 && /^[A-Z0-9&]{2,5}$/.test(words[0])) return words[0];
  return words
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}
