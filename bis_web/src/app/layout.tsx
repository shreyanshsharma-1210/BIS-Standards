import type { Metadata } from "next";
import localFont from "next/font/local";

import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import "./globals.css";

const notoSans = localFont({
  src: "./fonts/NotoSansVF.woff",
  variable: "--font-ux4g-sans",
  weight: "100 900",
});

const notoDisplay = localFont({
  src: "./fonts/NotoSansDisplayVF.woff",
  variable: "--font-ux4g-display",
  weight: "100 900",
});

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});

const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: {
    default: "BIS AI Standards Engine",
    template: "%s · BIS AI Standards Engine",
  },
  description:
    "Academic procurement intelligence portal aligned with UX4G principles for identifying applicable Indian Standards, analyzing tender specifications, and verifying deterministic product compliance.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-IN"
      className={`${notoSans.variable} ${notoDisplay.variable} ${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="font-sans antialiased">
        <div className="flex min-h-screen flex-col">
          <SiteNav />
          <main
            id="main-content"
            tabIndex={-1}
            className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6"
          >
            {children}
          </main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
