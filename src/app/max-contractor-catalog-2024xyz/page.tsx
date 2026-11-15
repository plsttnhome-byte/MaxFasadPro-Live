import type { Metadata } from "next";
import ContractorCatalogGrid from "@/components/shop/ContractorCatalogGrid";

export const metadata: Metadata = {
  title: "Каталог",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function MaxContractorCatalogPage() {
  return <ContractorCatalogGrid />;
}
