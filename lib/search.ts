"use server";

import Channel3 from "@channel3/sdk";
import type { Product } from "@channel3/sdk/resources/products";
import { cacheTag, cacheLife } from "next/cache";

const client = new Channel3({
  apiKey: process.env.CHANNEL3_API_KEY,
});

export async function searchProducts(query: string): Promise<Product[]> {
  "use cache";
  cacheTag("search-results");
  cacheLife("hours");

  try {
    if (!query || query.trim() === "") {
      return [];
    }

    const products = await client.search.perform({
      query: query.trim(),
      limit: 20,
    });

    return products;
  } catch (error) {
    console.error("Error searching products:", error);
    return [];
  }
}

