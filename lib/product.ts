"use server";

import Channel3 from "@channel3/sdk";
import type { ProductDetail } from "@channel3/sdk/resources/products";
import { cacheTag, cacheLife } from "next/cache";

const client = new Channel3({
  apiKey: process.env.CHANNEL3_API_KEY,
});

export async function getProductById(productId: string): Promise<ProductDetail | null> {
  "use cache";
  cacheTag("product-detail");
  cacheLife("days"); // Products rarely change, extend to 24 hours

  try {
    if (!productId || productId.trim() === "") {
      return null;
    }

    const product = await client.products.retrieve(productId.trim());
    return product;
  } catch (error) {
    console.error("Error fetching product:", error);
    return null;
  }
}

