import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PRODUCTS, getProductBySlug } from "@/lib/shop";
import ProductDetail from "@/components/shop/ProductDetail";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(
  props: PageProps<"/max-contractor-catalog-2024xyz/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params;
  const product = getProductBySlug(slug);
  if (!product) return {};

  return {
    title: product.name,
    robots: {
      index: false,
      follow: false,
      googleBot: {
        index: false,
        follow: false,
      },
    },
  };
}

export default async function ContractorProductPage(
  props: PageProps<"/max-contractor-catalog-2024xyz/[slug]">
) {
  const { slug } = await props.params;
  const product = getProductBySlug(slug);

  if (!product) notFound();

  return (
    <ProductDetail
      product={product}
      hideOrderButton
      showWholesalePrice
      backHref="/max-contractor-catalog-2024xyz"
    />
  );
}
