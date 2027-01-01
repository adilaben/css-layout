import type { Metadata, Viewport } from "next";
import "./lab.css";
import Shell from "@/components/lab/Shell";

export const metadata: Metadata = {
  metadataBase: new URL("https://layoutlab.adilaben.com"),
  title: { default: "Layout Lab · make CSS layout finally click", template: "%s · Layout Lab" },
  description: "Learn CSS Flexbox and Grid by moving real boxes. Interactive lessons, 30 challenges with a certificate, and a visual layout studio. Free, no login.",
  keywords: ["CSS", "flexbox", "grid", "layout", "tailwind", "learn CSS", "Layout Lab"],
  authors: [{ name: "Aâdila Bendahou", url: "https://www.adilaben.com" }],
  openGraph: { type: "website", siteName: "Layout Lab", title: "Layout Lab · make CSS layout finally click", description: "Learn Flexbox and Grid by moving real boxes. Free, no login." },
  twitter: { card: "summary" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#FFF8EF" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head><link rel="preload" href="/fonts/space-grotesk.woff2" as="font" type="font/woff2" crossOrigin="" /></head>
      <body><Shell>{children}</Shell></body>
    </html>
  );
}
