import { Caveat, Manrope } from "next/font/google";

// Handwritten accent on the Home page hero ("Your Idea. Our Support.").
export const caveat = Caveat({
  subsets: ["latin"],
  weight: ["700"], // only weight used (.hand)
  variable: "--font-caveat",
  display: "swap",
});

// Headings of the public website (approved "Concept 01 · Elegant Gradient" design). Body text is Inter (root layout).
// Loaded as the variable font: one file covers every weight used (500–800) instead of four static files.
export const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});
