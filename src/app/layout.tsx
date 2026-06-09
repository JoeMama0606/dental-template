import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { business } from "@/data/business";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  metadataBase: new URL(business.websiteUrl),
  title: `${business.name} | Luxury Med Spa in ${business.city}, ${business.state}`,
  description: `Experience luxury facials and advanced aesthetic treatments at ${business.shortName} in ${business.city}, ${business.state}. Serving ${business.serviceArea.join(", ")}. Book your free consultation today.`,
  keywords: [business.primaryKeyword, ...business.secondaryKeywords],
  openGraph: {
    title: `${business.name} | Luxury Med Spa in ${business.city}, ${business.state}`,
    description: `Premium facial treatments and aesthetic services in ${business.serviceArea[0]}, ${business.city} ${business.state}.`,
    url: business.websiteUrl,
    siteName: business.name,
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: business.websiteUrl,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
