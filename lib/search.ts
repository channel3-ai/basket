"use server";

import Channel3 from "@channel3/sdk";
import type { Product } from "@channel3/sdk/resources/products";
import { cacheTag, cacheLife } from "next/cache";

const client = new Channel3({
  apiKey: process.env.CHANNEL3_API_KEY,
});

export async function searchProducts(
  query?: string,
  imageData?: string,
  imageUrl?: string
): Promise<Product[]> {
  "use cache";
  cacheTag("search-results");
  cacheLife("hours");

  try {
    // Ensure at least one search parameter is provided
    const hasQuery = query && query.trim() !== "";
    const hasImageData = imageData && imageData.trim() !== "";
    const hasImageUrl = imageUrl && imageUrl.trim() !== "";

    if (!hasQuery && !hasImageData && !hasImageUrl) {
      return [];
    }

    const products = await client.search.perform({
      query: hasQuery ? query.trim() : undefined,
      base64_image: hasImageData ? imageData : undefined,
      image_url: hasImageUrl ? imageUrl : undefined,
      limit: 30,
      filters: {
        availability: ["InStock", "LimitedAvailability", "PreOrder"],
      },
    });

    return products;
  } catch (error) {
    console.error("Error searching products:", error);
    return [];
  }
}

