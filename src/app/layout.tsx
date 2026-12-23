import type { Metadata } from "next";
import { Fraunces, Hind_Siliguri, Archivo } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { CmsProvider } from "@/context/CmsContext";
import { PublicShell } from "@/components/PublicShell";
import { getCmsData } from "@/lib/cms";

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

export async function generateMetadata(): Promise<Metadata> {
  const cms = await getCmsData();
  return {
    metadataBase: new URL("https://ambulanceservicebd24.com"),
    alternates: {
      canonical: "/",
    },
    verification: {
      google: "ZEt4RPHIWe5ufRk93HHX0AgNlfZQVbLMofqUDjapw_c",
    },
    title: {
      default: cms.settings.seo_title,
      template: `%s | ${cms.settings.brand_name_en}`,
    },
    description: cms.settings.seo_description,
    openGraph: {
      type: "website",
      url: "https://ambulanceservicebd24.com",
      siteName: cms.settings.brand_name_en,
      title: cms.settings.seo_title,
      description: cms.settings.seo_description,
    },
    keywords: [
      "Ambulance Service in Dhaka",
      "ICU Ambulance Dhaka",
      "NICU Ambulance Dhaka",
      "AC Ambulance Dhaka",
      "Freezer Van Dhaka",
      "Inter-District Ambulance Bangladesh",
      cms.settings.brand_name_en,
      cms.settings.phone_display,
    ],
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cms = await getCmsData();

  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${hindSiliguri.variable} ${archivo.variable}`}
    >
      <head>
        <script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-M9D7BRJ5"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-page text-body antialiased">
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-M9D7BRJ5"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <CmsProvider data={cms}>
          <LanguageProvider>
            <PublicShell>{children}</PublicShell>
          </LanguageProvider>
        </CmsProvider>
      </body>
    </html>
  );
}
