import { freshProducts } from "./fresh-data";
import { spiceProducts } from "./spice-data";

export const allProducts = [...spiceProducts, ...freshProducts];

export function getProduct(slug: string) {
  return allProducts.find((product) => product.slug === slug);
}
