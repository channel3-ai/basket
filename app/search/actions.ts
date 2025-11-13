"use server";

import { searchProducts } from "@/lib/search";
import type { Product } from "@channel3/sdk/resources/products";

export async function performSearch(
  query: string,
  imageData?: string,
  imageUrl?: string
): Promise<Product[]> {
  return searchProducts(query, imageData, imageUrl);
}

