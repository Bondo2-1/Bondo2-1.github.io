import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://bondo2-1.github.io"),
  alternates: { canonical: "/" },
  title: "Mohamed Khaled — Automation Developer & Software Engineer",
  description: "Workflow automation, backend APIs, and container infrastructure. Experience and skills of Mohamed Khaled, a software engineer based in Giza, Egypt.",
  openGraph: {
    url: "/",
    title: "Mohamed Khaled — Automation Developer",
    description: "Explore Mohamed Khaled’s n8n workflows, bank comparison demo, and backend engineering experience.",
    type: "website",
    images: [{ url: "/share.jpg", width: 1200, height: 630, alt: "Mohamed Khaled, Automation Developer & Software Engineer" }],
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/favicon.svg" },
  other: { "page-type": "service", "site-kind": "other" },
};

export const viewport: Viewport = { themeColor: "#e8e1de", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="portfolio" data-type="service" data-radius="soft" data-buttons="solid" data-motion="" suppressHydrationWarning>
      <head>
        {/* eslint-disable-next-line @next/next/no-css-tags */}
        <link rel="stylesheet" href="/assets/taste/motion/motion.css" />
        <link rel="preload" href="/assets/fonts/anton-latin-400-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/assets/fonts/inter-latin-wght-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="modulepreload" href="/assets/taste/moments/moments.js" />
        <link rel="modulepreload" href="/assets/taste/moments/lib.js" />
        <link rel="modulepreload" href="/assets/taste/moments/word-highlight/moment.js" />
        <link rel="modulepreload" href="/assets/taste/motion/motion.js" />
        <Script id="motion-guard" strategy="beforeInteractive">{`document.documentElement.classList.add('m-enter','mo-js');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700);setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500);`}</Script>
      </head>
      <body>
        {children}
        <Script src="/hero-entrance.js" type="module" strategy="afterInteractive" />
        <Script src="/assets/taste/moments/moments.js" type="module" strategy="afterInteractive" />
        <Script src="/navigation.js" strategy="afterInteractive" />
        <Script src="/hero-mascot.js" strategy="afterInteractive" />
        <Script src="/reveals.js" strategy="afterInteractive" />
        <Script src="/experience-art.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
