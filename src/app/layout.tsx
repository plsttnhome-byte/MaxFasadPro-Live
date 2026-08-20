import type { Metadata } from "next";
import Script from "next/script";
import { Golos_Text, Geist_Mono } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SmoothScrollProvider from "@/components/layout/SmoothScrollProvider";
import { SITE } from "@/lib/constants";
import "lenis/dist/lenis.css";
import "./globals.css";

const golosText = Golos_Text({
  variable: "--font-golos",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Утеплення фасадів Житомир | Розрахунок за 30 сек | MaxFasadPro",
    template: `%s | ${SITE.name}`,
  },
  description:
    "Утеплимо дім за 7 днів. Графіт, пінопласт, мінвата під ключ. Безкоштовний онлайн-розрахунок вартості. ☎ 067 20 00 596",
  keywords: [
    "утеплення фасаду Житомир",
    "утеплення будинку Житомир",
    "утеплення квартири",
    "фасадні роботи Житомир",
    "утеплення пінопластом",
    "утеплення мінватою",
    "утеплення графітом",
    "MaxFasadPro",
  ],
  authors: [{ name: SITE.name, url: SITE.url }],
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    siteName: SITE.name,
    locale: "uk_UA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="uk"
      className={`${golosText.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
      data-scroll-behavior="smooth"
    >
      <body className="min-h-full flex flex-col bg-paper text-ink" suppressHydrationWarning>
        <Script
          id="gtm-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-PTTT9CW2');`,
          }}
        />
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-PTTT9CW2"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <SmoothScrollProvider>
          <Header />
          <main className="flex-1" suppressHydrationWarning>
            {children}
          </main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
