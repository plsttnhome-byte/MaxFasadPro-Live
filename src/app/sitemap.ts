import type { MetadataRoute } from "next";
import { SITE } from "@/lib/constants";
import { PRODUCTS } from "@/lib/shop";

export const dynamic = "force-static";

// Public pages only. The private contractor catalog is intentionally absent.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE.url}/` },
    { url: `${SITE.url}/shop/` },
    ...PRODUCTS.map((product) => ({ url: `${SITE.url}/shop/${product.slug}/` })),
  ];
}
