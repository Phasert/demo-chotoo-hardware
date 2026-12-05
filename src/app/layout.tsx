import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chotoo Hardware | Tools, Building Materials & Hardware Essentials",
  description:
    "A website concept for Chotoo Hardware: browse hardware categories, featured products and supplier brands. Illustrative demonstration content.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#20252b",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-TT" data-scroll-behavior="smooth" className="antialiased">
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
