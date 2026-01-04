import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { LenisProvider } from "@/components/LenisProvider";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

const serif = Cormorant_Garamond({
  variable: "--font-vi-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const sans = Inter({
  variable: "--font-vi-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Viana Vath",
    template: "%s · Viana Vath",
  },
  description: "Viana Vath — fashion model. Presence, refined.",
  metadataBase: new URL("https://vianavath.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Viana Vath",
    description: "Presence, refined.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${serif.variable} ${sans.variable} antialiased`}>
        <LenisProvider>
          <Nav />
          <main className="pt-28 sm:pt-32">{children}</main>
          <Footer />
        </LenisProvider>
      </body>
    </html>
  );
}
