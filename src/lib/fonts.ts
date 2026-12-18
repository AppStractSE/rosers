import { EB_Garamond, Jost } from "next/font/google";

// Free stand-ins for the graphic profile's typefaces:
// Jost for Futura, EB Garamond for Adobe Garamond.
// To use the licensed fonts, swap these for next/font/local and keep the
// same CSS variable names.
export const garamond = EB_Garamond({
  subsets: ["latin"],
  variable: "--font-garamond",
  weight: ["400", "500", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const futura = Jost({
  subsets: ["latin"],
  variable: "--font-futura",
  weight: ["400", "500", "700"],
  style: ["normal", "italic"],
  display: "swap",
});
