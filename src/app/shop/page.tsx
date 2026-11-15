import type { Metadata } from "next";
import ShopScrollRestore from "@/components/shop/ShopScrollRestore";
import ShopHero from "@/components/shop/ShopHero";
import ShopCatalogGrid from "@/components/shop/ShopCatalogGrid";
import ShopGuide from "@/components/shop/ShopGuide";
import ShopCoverage from "@/components/shop/ShopCoverage";
import ShopFAQ from "@/components/shop/ShopFAQ";
import ShopServiceCTA from "@/components/shop/ShopServiceCTA";
import ShopContact from "@/components/shop/ShopContact";

export const metadata: Metadata = {
  title: "Каталог матеріалів MFP",
  description:
    "BARANEK, MFP STONE, QUARTS GRUNT — декоративні штукатурки та ґрунти від MaxFasadPro. Європейська якість, 720+ кольорів, власне виробництво з гарантією.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  return (
    <div className="bg-ink">
      <ShopScrollRestore />
      <ShopHero />
      <ShopCatalogGrid />
      <ShopGuide />
      <ShopCoverage />
      <ShopFAQ />
      <ShopServiceCTA />
      <ShopContact />
    </div>
  );
}
