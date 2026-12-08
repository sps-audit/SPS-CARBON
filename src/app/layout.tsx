import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/controls.css";
import "./styles/chrome.css";
import "./styles/sections.css";
import "./styles/home.css";
import "./styles/pages.css";
import "./styles/product.css";
import "./styles/plates.css";
import "./styles/offers.css";
import "./styles/contact.css";
import "./styles/auth.css";
import "./styles/motion.css";
import "./styles/phone.css";
import "./styles/direction.css";
import "./styles/ledger.css";
import { SiteFrame } from "@/components/site-frame";
import { shareMetadata, siteOrigin } from "@/lib/share";
import { THEME_BOOT, THEME_COLORS } from "@/lib/theme";

// Mona Sans (SIL Open Font License 1.1, github.com/github/mona-sans), one
// variable file with optical size, width and weight axes, subset to Latin and
// French. Self-hosted: no request to a third party, no build-time download.
const mona = localFont({
  src: [{ path: "./fonts/MonaSans-VF.woff2", weight: "200 900", style: "normal" }],
  variable: "--font-mona",
  display: "swap",
  preload: true,
  declarations: [{ prop: "font-stretch", value: "75% 125%" }],
});

// Archivo (SIL Open Font License 1.1, The Archivo Project Authors), the
// typeface of the SPS-CARBON wordmark, named by the brand kit as the website
// headline face. One variable file, width 62 to 125 and weight 100 to 900,
// subset to Latin and French (src/app/fonts/OFL-Archivo.txt).
const archivo = localFont({
  src: [{ path: "./fonts/Archivo-VF.woff2", weight: "100 900", style: "normal" }],
  variable: "--font-archivo",
  display: "swap",
  preload: true,
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
});

export const metadata: Metadata = {
  // Canonical links are set page by page, never here: a page without its own
  // `alternates` would inherit the layout's and point at the home page.
  metadataBase: new URL(siteOrigin),
  title: "SPS-CARBON | Comptabilité carbone pour les entreprises au Maroc",
  description:
    "Mesurez, pilotez et réduisez vos émissions. SPS-CARBON réunit vos données d’énergie, de carburant, d’achats et de transport et calcule vos Scopes 1, 2 et 3 avec une méthode traçable, accompagné par un cabinet QHSE et RSE marocain.",
  // Icons come from favicon.ico (browser tabs) and apple-icon.png (home screens)
  // in this folder: light symbol on petrol, readable in light and dark tab bars.
  ...shareMetadata(
    "SPS-CARBON | Mesurez, pilotez et réduisez vos émissions",
    "Plateforme de comptabilité carbone pour les entreprises au Maroc : collecte guidée, calcul traçable des Scopes 1, 2 et 3, plan de réduction et préparation au MACF.",
  ),
};

export const viewport: Viewport = {
  themeColor: THEME_COLORS.light,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`${mona.variable} ${archivo.variable}`} data-theme="light" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT }} />
      </head>
      <body>
        <SiteFrame>{children}</SiteFrame>
      </body>
    </html>
  );
}
