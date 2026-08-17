import type { Metadata } from "next";
import ShopCatalog from "@/components/shop/ShopCatalog";
import AmbientBackground from "@/components/visual/AmbientBackground";

export const metadata: Metadata = {
  title: "Каталог товарів",
  description:
    "Матеріали та комплектуючі для утеплення фасаду від MaxFasadPro. Розділ наповнюється — зв'яжіться з нами для актуального прайсу.",
  alternates: { canonical: "/shop" },
  robots: { index: false, follow: true },
};

export default function ShopPage() {
  return (
    <div className="relative min-h-[60vh] bg-ink">
      <AmbientBackground />
      <ShopCatalog />
    </div>
  );
}
