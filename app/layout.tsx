import type { Metadata } from "next";
import { Suspense } from "react";
import localFont from "next/font/local";
import "lenis/dist/lenis.css";
import "./globals.css";
import { SmoothScroll } from "@/components/site/SmoothScroll";
import { SiteMotion } from "@/components/site/SiteMotion";
import { PageTransition } from "@/components/site/PageTransition";
import { FeedbackPreview } from "@rc/website-feedback/preview";
import { ChiselPreview } from "@/components/chisel/ReviewClient";
import { Preloader } from "@/components/site/Preloader";
import { isSanityConfigured } from "@/sanity/env";
import { getSanityClient } from "@/sanity/lib/client";
import { preloaderImagesQuery } from "@/sanity/lib/queries";

const hankenGrotesk = localFont({
  variable: "--font-hanken-grotesk",
  display: "swap",
  preload: false,
  src: [
    { path: "../public/fonts/HankenGrotesk-Light.woff2", weight: "300", style: "normal" },
    { path: "../public/fonts/HankenGrotesk-Regular.woff2", weight: "400", style: "normal" },
    { path: "../public/fonts/HankenGrotesk-Medium.woff2", weight: "500", style: "normal" },
    { path: "../public/fonts/HankenGrotesk-SemiBold.woff2", weight: "600", style: "normal" },
  ],
});

const chivoMono = localFont({
  variable: "--font-chivo-mono",
  display: "swap",
  preload: false,
  src: [
    { path: "../public/fonts/ChivoMono-Regular.woff2", weight: "400", style: "normal" },
    { path: "../public/fonts/ChivoMono-Medium.woff2", weight: "500", style: "normal" },
    { path: "../public/fonts/ChivoMono-SemiBold.woff2", weight: "600", style: "normal" },
  ],
});

export const metadata: Metadata = {
  title: "RC Architecture — Space Making",
  description: "A Bengaluru-based design studio crafting high-impact spaces with purpose.",
};

async function preloaderFrames() {
  if (!isSanityConfigured) return [];
  try {
    const sanityClient = await getSanityClient();
    const frames = await sanityClient.fetch<{ url: string; alt: string }[]>(
      preloaderImagesQuery,
      {},
      { next: { revalidate: 300 } },
    );
    return frames.filter((frame) => frame?.url);
  } catch {
    return [];
  }
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const frames = await preloaderFrames();
  return (
    <html
      lang="en"
      className={`${hankenGrotesk.variable} ${chivoMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: `try{var q=new URLSearchParams(location.search);if(q.get('preloader')==='0'||(q.get('preloader')!=='1'&&sessionStorage.getItem('rc-preloaded')==='1'))document.documentElement.dataset.preloaded='1';else sessionStorage.setItem('rc-preloaded','1')}catch(e){}` }} />
      </head>
      <body><Preloader images={frames} /><SiteMotion /><SmoothScroll /><a className="skip-link" href="#main-content">Skip to main content</a><PageTransition><Suspense fallback={<main className="loading-page" aria-label="Loading"><div /><div /><div /><span className="sr-only">Loading page</span></main>}>{children}<noscript data-route-content-ready="" /></Suspense></PageTransition><FeedbackPreview />{process.env.CHISEL_ENABLED === "1" && <ChiselPreview />}</body>
    </html>
  );
}
