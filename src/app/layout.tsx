import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-barlow",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Chotoo & Sons | General Hardware in San Juan, Trinidad",
  description:
    "For all your building needs. Chotoo & Sons, Corner Goose Lane and El Socorro Road, San Juan. Search products and ask on WhatsApp. Website concept.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#0f2a1a",
};

// Skip the logo intro after the first page view in this browser session.
const introScript = `try{if(sessionStorage.getItem("chotoo:intro"))document.documentElement.setAttribute("data-intro-seen","");else sessionStorage.setItem("chotoo:intro","1")}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-TT"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${barlow.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
