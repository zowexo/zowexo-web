import type { MetadataRoute } from "next";
import { allProducts } from "./products/product-data";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://www.zowexoglobal.com/",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    ...allProducts.map((product) => ({
      url: `https://www.zowexoglobal.com/products/${product.slug}/`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
