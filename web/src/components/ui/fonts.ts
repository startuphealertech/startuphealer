import { Archivo_Narrow, Caveat, Cormorant_Garamond } from "next/font/google";

// Display fonts used only by the Success Stories page (accent italics + stat numbers).
export const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

export const archivoNarrow = Archivo_Narrow({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-archivo-narrow",
  display: "swap",
});

// Handwritten accent on the Home page hero ("Your Idea. Our Support.").
export const caveat = Caveat({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-caveat",
  display: "swap",
});
