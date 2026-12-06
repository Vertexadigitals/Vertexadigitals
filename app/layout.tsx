import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import Script from "next/script";
import { Navbar } from "@/components/Navbar";
import { QuoteCTA } from "@/components/sections/QuoteCTA";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { generateSeoMetadata } from "@/lib/seo";
import { getOrganizationSchema, getWebsiteSchema } from "@/lib/schema";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  ...generateSeoMetadata({
    title: "Vertexa Marketing | Your Complete Digital Growth Partner",
    description:
      "We design, build, and scale digital experiences for ambitious brands across the US, UK, EU, and Australia. Web development, mobile apps, SEO, paid ads, branding, and content.",
    canonical: "/",
  }),
  // Overrides the plain string above with the template Next.js uses to
  // suffix every other page's <title> with " | Vertexa Marketing".
  title: {
    default: "Vertexa Marketing | Your Complete Digital Growth Partner",
    template: "%s | Vertexa Marketing",
  },
  // Explicit alongside the app/ icon file conventions (favicon.ico,
  // icon.png, apple-icon.png) as a defensive second source for crawlers —
  // points at the public/ duplicates so both mechanisms agree on the URLs.
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
  },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <head>
        <link rel="mcp" href="/.well-known/mcp.json" type="application/json" />
      </head>
      <body className="min-h-full flex flex-col">
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-CJ8W2PXSD7"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-CJ8W2PXSD7');
          `}
        </Script>
        <JsonLd data={[getOrganizationSchema(), getWebsiteSchema()]} />
        <Navbar />
        <main className="flex-1">{children}</main>
        <QuoteCTA />
        <Footer />
      </body>
    </html>
  );
}
