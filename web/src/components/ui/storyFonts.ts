import { Archivo_Narrow, Cormorant_Garamond } from "next/font/google";

// Display fonts for the Success Stories record board (accent italics + stat numbers). Kept out of ./fonts.ts:
// next/font preloads every font declared in a module the root layout imports, so declaring them there made
// every page download ~92 KB of fonts that no page shows. Import from here only where they are rendered.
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

