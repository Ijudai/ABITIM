import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { getSiteUrl } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: "variable",
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: "variable",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  // Relative canonicals, social URLs and the sitemap become absolute once
  // `siteConfig.siteUrl` is supplied; until then nothing claims an origin.
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  applicationName: siteConfig.name,
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#F5F1E9",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${cormorantGaramond.variable} h-full antialiased`}
    >
      <body id="top" className="flex min-h-full flex-col">
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important;clip-path:none!important}header[data-overlay]{background-color:#F5F1E9!important;border-bottom-color:#E3D9C9!important}header[data-overlay] nav a,header[data-overlay] a[href="/"] span,header[data-overlay] button[aria-controls]{color:#24211E!important}header[data-overlay] a:focus-visible,header[data-overlay] button:focus-visible{outline-color:#24211E!important}`}</style>
        </noscript>
        <a
          href="#main-content"
          className="absolute left-4 top-4 z-50 inline-flex min-h-11 -translate-y-24 items-center rounded-xs bg-charcoal px-4 font-sans text-button uppercase text-ivory transition-transform duration-150 focus:translate-y-0 motion-reduce:transition-none"
        >
          Skip to content
        </a>
        <Header />
        <main
          id="main-content"
          tabIndex={-1}
          className="flex flex-1 flex-col focus:outline-none"
        >
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
