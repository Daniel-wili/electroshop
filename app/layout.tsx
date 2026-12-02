import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const siteUrl = "https://electroshop-website.vercel.app/";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "ElectroShop | Votre boutique électronique",
    template: "%s | ElectroShop",
  },
  description: "Bienvenue chez ElectroShop, votre boutique spécialisée dans la vente d'équipements électroniques. Découvrez une sélection de smartphones, ordinateurs, tablettes, accessoires et appareils électroniques au meilleur prix.",
  applicationName: "ElectroShop",
  keywords: [
    "ElectroShop",
    "boutique électronique",
    "vente électronique",
    "smartphones",
    "ordinateurs",
    "tablettes",
    "accessoires électroniques",
    "électroménager",
    "achat électronique Cameroun",
  ],
  authors: [
    {
      name: "ElectroShop",
      url: siteUrl,
    },
  ],
  creator: "ElectroShop",
  publisher: "ElectroShop",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "fr_CM",
    url: siteUrl,
    siteName: "ElectroShop",
    title: "ElectroShop | Votre boutique électronique",
    description: "Découvrez ElectroShop, votre destination pour les équipements électroniques. Smartphones, ordinateurs, tablettes et accessoires : trouvez les produits adaptés à vos besoins.",
    images: [
      {
        url: `${siteUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "ElectroShop - Votre boutique électronique",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "ElectroShop | Votre boutique électronique",
    description: "Découvrez notre sélection de produits électroniques et trouvez votre prochain équipement chez ElectroShop.",
    images: [`${siteUrl}/og-image.png`],
  },
  icons: {
    icon: `${siteUrl}/favicon.ico`,
    shortcut: `${siteUrl}/favicon.ico`,
    apple: `${siteUrl}/og-image.png`,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  category: "shopping",
};

export const viewport: Viewport = {
  themeColor: "#0F172A",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}