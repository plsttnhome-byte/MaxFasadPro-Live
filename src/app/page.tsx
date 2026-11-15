import type { Metadata } from "next";
import SplitHeroCalculator from "@/components/home/SplitHeroCalculator";
import ServicesSection from "@/components/home/ServicesSection";
import ProcessSection from "@/components/home/ProcessSection";
import MaterialsInfoSection from "@/components/home/MaterialsInfoSection";
import PortfolioSection from "@/components/home/PortfolioSection";
import ReviewsSection from "@/components/home/ReviewsSection";
import AdditionalServicesSection from "@/components/home/AdditionalServicesSection";
import FAQSection from "@/components/home/FAQSection";
import ConsultationCTA from "@/components/home/ConsultationCTA";
import AmbientBackground from "@/components/visual/AmbientBackground";
import Calculator from "@/components/home/Calculator";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Утеплення будинків і квартир Житомир | MaxFasadPro",
  description:
    "Професійне утеплення фасадів у Житомирі та області. Теплі будинки з гарантією 3 роки. Власна бригада, фіксована ціна. Розрахунок за 30 сек!",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Утеплення будинків і квартир Житомир | MaxFasadPro",
    description:
      "Професійне утеплення фасадів у Житомирі та області. Теплі будинки з гарантією 3 роки. Власна бригада, фіксована ціна. Розрахунок за 30 сек!",
    url: "/",
    locale: "uk_UA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Утеплення будинків і квартир Житомир | MaxFasadPro",
    description:
      "Професійне утеплення фасадів у Житомирі та області. Теплі будинки з гарантією 3 роки. Власна бригада, фіксована ціна. Розрахунок за 30 сек!",
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: SITE.name,
  image: `${SITE.url}/logo.jpg`,
  telephone: SITE.phoneHref.replace("tel:", ""),
  priceRange: "₴₴",
  foundingDate: String(SITE.foundedYear),
  address: {
    "@type": "PostalAddress",
    streetAddress: "вул. Якова Зайка, 7",
    addressLocality: "Житомир",
    postalCode: "10001",
    addressCountry: "UA",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: SITE.mapCoordinates.lat,
    longitude: SITE.mapCoordinates.lng,
  },
  areaServed: "Житомирська область",
  sameAs: [SITE.instagramHref],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
      />
      <div className="relative bg-ink" suppressHydrationWarning>
        <AmbientBackground />
        <SplitHeroCalculator />
        <ServicesSection />
        <ProcessSection />
        <MaterialsInfoSection />
        <PortfolioSection />
        <ReviewsSection />
        <AdditionalServicesSection />
        <section id="calculator" className="relative z-10 scroll-mt-[65px] px-4 py-8 sm:scroll-mt-24 lg:hidden">
          <div className="mx-auto max-w-xl" suppressHydrationWarning>
            <Calculator />
          </div>
        </section>
      </div>
      <FAQSection />
      <ConsultationCTA />
    </>
  );
}
