// Changed by Setup Rush, December 2026 (see NOTICE).
import type { Metadata, Viewport } from "next";
import { SITE } from "@/lib/site";
import "react-grid-layout/css/styles.css";
import "react-resizable/css/styles.css";
import "./globals.css";
import "./setup-rush.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.title,
    template: "%s · Setup Rush",
  },
  description: SITE.description,
  applicationName: SITE.shortName,
  keywords: SITE.keywords,
  authors: [{ name: "Setup Rush", url: SITE.home }],
  creator: "Setup Rush",
  publisher: "Setup Rush",
  category: "finance",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
    locale: "en_US",
    // Images come from app/opengraph-image.tsx.
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
    // Images come from app/twitter-image.tsx.
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  appleWebApp: {
    capable: true,
    title: SITE.shortName,
    statusBarStyle: "black-translucent",
  },
  formatDetection: { telephone: false, email: false, address: false },
  other: {
    "msapplication-TileColor": SITE.themeColor,
  },
};

export const viewport: Viewport = {
  themeColor: SITE.themeColor,
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // The Setup Rush theme is the default; lib/theme.ts swaps the attribute
    // and tokens when another theme is picked.
    <html lang="en" className="h-full" data-theme="setup-rush" suppressHydrationWarning>
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
