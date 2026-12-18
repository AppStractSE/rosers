import { Cormorant_Garamond, Jost } from "next/font/google";

// Free stand-ins for the graphic profile's Garamond and Futura. To use the
// licensed fonts, swap these for next/font/local with the same variables.
export const garamond = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-garamond",
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

export const futura = Jost({
  subsets: ["latin"],
  variable: "--font-futura",
  weight: ["300", "400", "500", "700"],
  display: "swap",
});
