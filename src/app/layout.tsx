import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navigation from "../components/Navigation";
import Footer from "@/components/Footer";
import ReduxProvider from "@/components/providers/ReduxProvider";

export const metadata: Metadata = {
  title: "Layout Lab",
  description: "Master CSS Flexbox & Grid with Interactive Challenges",
  keywords: "CSS, flexbox, grid, layout, tailwind, HTML, learning, web development, Layout Lab",
  authors: [{ name: "Aâdila BENDAHOU" }],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#4f46e5", // Indigo 600
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased text-gray-800 bg-gray-50">
        <div className="min-h-screen flex flex-col">
          <Navigation />
          <main className="flex-grow pt-16">
            <ReduxProvider>{children}</ReduxProvider>
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}