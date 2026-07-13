import type { Product } from "../value-objects/layicify-core.vo";
export function findProductsByCategory(products: Product[], category: string, district: string): Product[] {
  return products.filter(p => p.category === category && p.district === district && p.inStock);
}