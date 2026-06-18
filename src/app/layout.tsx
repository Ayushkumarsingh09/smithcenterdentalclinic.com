import type { Metadata, Viewport } from "next";
import { DM_Sans, Cormorant_Garamond } from "next/font/google";
import { clinic } from "@/lib/data";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.smithcenterdentalclinic.com"),
  title: {
    default: `${clinic.name} | Family Dentist in Smith Center, KS`,
    template: `%s | ${clinic.shortName}`,
  },
  description:
    "Smith Center Dental Clinic provides compassionate family and cosmetic dentistry. Dr. Christopher Birkestrand & Dr. Sarah Sexton. Call (785) 212-8282.",
  keywords: [
    "dentist Smith Center KS",
    "family dentistry",
    "cosmetic dentistry",
    "Smith Center Dental Clinic",
    "Dr Birkestrand",
    "Dr Sarah Sexton",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.smithcenterdentalclinic.com",
    siteName: clinic.name,
    title: `${clinic.name} | Personalized Dental Care You Can Trust`,
    description: clinic.description,
    images: [{ url: "/images/hero/banner1.jpg", width: 1200, height: 630 }],
  },
};

export const viewport: Viewport = {
  themeColor: "#2d6a5f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${dmSans.variable} ${cormorant.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
