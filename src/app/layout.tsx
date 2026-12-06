import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dovilla Sweet | Swiss Chocolate & Luxury Gifting — Kuwait",
  description:
    "Artisanal Swiss chocolate gift boxes, custom-branded corporate chocolates, and wholesale cacao packages in Hawalli, Kuwait. Same-day chilled delivery.",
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
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-primary selection:text-primary-foreground transition-colors duration-500">
        {children}
      </body>
    </html>
  );
}
