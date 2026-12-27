import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";
import { MeasurementDrawerProvider } from "@/components/MeasurementDrawer";
import { FloatingNavbar } from "@/components/FloatingNavbar";
import { Footer } from "@/components/Footer";
import { MobileActionBar } from "@/components/MobileActionBar";
import { LocalBusinessJsonLd } from "@/components/JsonLd";
import { BUSINESS, SITE_URL } from "@/lib/business";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "V Group | uPVC Doors & Windows & Modular Cupboards in Vijayawada",
    template: "%s | V Group Vijayawada",
  },
  description:
    "Architectural uPVC doors & windows and bespoke floor-to-ceiling modular cupboards in Vijayawada & outstation locations. Showroom at Chuttugunta, Eluru Road.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: BUSINESS.name,
    title: "V Group | uPVC Doors & Windows & Modular Cupboards in Vijayawada",
    description:
      "Precision uPVC fenestration and modular storage works across Vijayawada, Guntur, Amaravati, and Andhra Pradesh.",
    images: [
      {
        url: "/images/hero-upvc-villa.jpg",
        width: 1408,
        height: 768,
        alt: "V Group uPVC Sliding Doors & Architectural Interiors in Vijayawada",
      },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${plusJakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F7F5F0] text-[#122022]">
        <LocalBusinessJsonLd />
        <MotionProvider>
          <MeasurementDrawerProvider>
            <FloatingNavbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <MobileActionBar />
          </MeasurementDrawerProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
