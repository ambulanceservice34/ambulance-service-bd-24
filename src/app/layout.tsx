import type { Metadata } from "next";
import { Fraunces, Hind_Siliguri, Archivo } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MobileBottomBar } from "@/components/MobileBottomBar";
import { LanguageProvider } from "@/context/LanguageContext";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  axes: ["SOFT", "WONK"],
  style: ["normal", "italic"],
  display: "swap",
});

const hindSiliguri = Hind_Siliguri({
  subsets: ["latin", "bengali"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hind",
  display: "swap",
});

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Ambulance Service in Dhaka: 01793-249305 | Ambulance Service BD 24",
    template: "%s | Ambulance Service BD 24",
  },
  description:
    "Fast 24/7 emergency ambulance service in Dhaka from Maghbazar. ICU, NICU, AC, Freezer Van and Inter-District Ambulance. Fare confirmed first. Call 01793-249305.",
  keywords: [
    "Ambulance Service in Dhaka",
    "ICU Ambulance Dhaka",
    "NICU Ambulance Dhaka",
    "AC Ambulance Dhaka",
    "Freezer Van Dhaka",
    "Inter-District Ambulance Bangladesh",
    "Ambulance Service BD 24",
    "01793-249305",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${hindSiliguri.variable} ${archivo.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-page text-body antialiased">
        <LanguageProvider>
          <div id="top" className="warm flex min-h-screen flex-col">
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <SiteFooter />
            <MobileBottomBar />
          </div>
        </LanguageProvider>
      </body>
    </html>
  );
}
