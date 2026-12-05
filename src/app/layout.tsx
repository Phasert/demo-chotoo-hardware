import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chotoo & Sons General Hardware | San Juan, Trinidad and Tobago",
  description:
    "For all your building needs: a website concept for Chotoo & Sons General Hardware, Corner Goose Lane and El Socorro Road, San Juan. Illustrative demonstration content.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#12341f",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-TT" data-scroll-behavior="smooth" className="antialiased">
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
