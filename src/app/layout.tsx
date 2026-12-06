import type { Metadata } from "next";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";

export const metadata: Metadata = {
  title: "Dovilla Sweet | Swiss Chocolate & Luxury Gifting — Kuwait",
  description:
    "Artisanal Swiss chocolate gift boxes, custom-branded corporate chocolates, and 12–100 kg wholesale cacao packages in Hawalli, Kuwait. Same-day chilled delivery.",
  keywords: [
    "Swiss chocolate Kuwait",
    "Dovilla Sweet",
    "corporate chocolate gifts Kuwait",
    "Hawalli chocolate shop",
    "wholesale Swiss chocolate Kuwait",
    "شوكولاتة سويسرية الكويت",
    "دوفيلا سويت",
  ],
  openGraph: {
    title: "Dovilla Sweet | Swiss Chocolatier — Kuwait",
    description:
      "Signature Swiss chocolate gift boxes, bespoke corporate foil wrapping, and B2B wholesale in Kuwait.",
    type: "website",
    locale: "en_KW",
    siteName: "Dovilla Sweet",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Store",
  name: "Dovilla Sweets & Pastries Co.",
  alternateName: "دوفيلا للحلويات والمعجنات",
  url: "https://dovilla.kw",
  telephone: "+96595595657",
  priceRange: "KWD 14.000 - KWD 38.000",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Tunis Street, Block 3, Ali Fahad Charity Building",
    addressLocality: "Hawalli",
    addressRegion: "Al Asimah",
    addressCountry: "KW",
  },
  sameAs: ["https://www.instagram.com/dovilla.sweet/"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400..900;1,9..144,400..700&family=IBM+Plex+Sans+Arabic:wght@100;200;300;400;500;600;700&family=Outfit:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
