import localFont from "next/font/local";

// Garamond Premier Pro ships in optical sizes; each one is mapped to a weight
// so Tailwind's font-weight utilities pick the right cut.
export const garamond = localFont({
  variable: "--font-garamond",
  display: "swap",
  src: [
    { path: "../fonts/GaramondPremrPro-LtDisp.otf", weight: "200" },
    { path: "../fonts/GaramondPremrPro-Disp.otf", weight: "300" },
    { path: "../fonts/GaramondPremrPro.otf", weight: "400" },
    { path: "../fonts/GaramondPremrPro-Subh.otf", weight: "500" },
  ],
});

export const futura = localFont({
  variable: "--font-futura",
  display: "swap",
  src: [
    { path: "../fonts/FuturaStd-Light.otf", weight: "300" },
    { path: "../fonts/FuturaStd-Book.otf", weight: "400" },
    { path: "../fonts/FuturaStd-Heavy.otf", weight: "700" },
  ],
});
