"use server";

import { searchProducts } from "@/lib/search";
import type { Product } from "@channel3/sdk/resources/products";
import { generateObject } from "ai";
import { z } from "zod";
import type { SearchQuery } from "@/lib/types/search";
import { appConfig } from "@/lib/config";

// Re-export for consistency with performSmartSearch
export { searchProducts as performSearch };

// Phase 1: Generate just the queries (fast - only AI call)
export async function generateSmartQueries(
  query: string,
  imageData?: string,
  imageUrl?: string
): Promise<SearchQuery[]> {
  "use cache";
  
  try {
    const systemPrompt = `You are an expert shopping search optimizer for ${appConfig.searchContext}.

Your task: Given a user's input, generate up to 5 distinct, high-quality product search queries that best capture what the user wants.

Guidelines:
- Focus on understanding the user's intent, not just rephrasing.
- Make each query specific, concise, and directly usable for product search.
- Cover different possible interpretations or facets (style, brand, material, color, purpose, etc.).
- Keep queries under ~10 words when possible.
- Use natural shopping-style phrasing relevant to this type of store.
- Output only structured results — no reasoning or explanations.`;

  const hasImage = !!(imageData || imageUrl);
  const imageContextPrompt = `The user has also provided an image.

For each generated query, decide intelligently whether the image should be included:
- Include the image if it adds useful visual context (e.g., shows product type, color, or design).
- Exclude it if it's irrelevant or would overly narrow results.`;

    // Build the user message with image if present
    const userMessage: Array<{ type: "text"; text: string } | { type: "image"; image: string }> = [];
    
    // Only add query text if it's not empty
    if (query && query.trim() !== "") {
      userMessage.push({ type: "text" as const, text: `Query: "${query}"` });
    } else if (hasImage) {
      // If there's only an image, add a prompt asking the AI to describe what it sees
      userMessage.push({ type: "text" as const, text: "Generate search queries based on this image. Identify the product type, style, color, and other relevant attributes to create effective product search queries." });
    }
    
    if (imageData) {
      userMessage.push({ type: "image" as const, image: imageData });
    } else if (imageUrl) {
      userMessage.push({ type: "image" as const, image: imageUrl });
    }

    // Generate search queries using AI via AI Gateway with structured output
    const { object } = await generateObject({
      model: "google/gemini-2.5-flash-lite",
      schema: z.object({
        queries: z.array(
          z.object({
            reasoning: z.string().describe("Brief explanation of why this query was chosen"),
            query: z.string().describe("The optimized search query"),
            includeImage: z.boolean().describe("Whether to include the image in this search"),
          })
        ),
      }),
      system: hasImage ? systemPrompt + imageContextPrompt : systemPrompt,
      messages: [
        {
          role: "user",
          content: userMessage,
        },
      ],
    });

    return object.queries;
  } catch (error) {
    console.error("Error generating smart queries:", error);
    // Fallback to using the original query
    return [{ query, includeImage: !!(imageData || imageUrl), reasoning: "Using original query" }];
  }
}

// Phase 2: Search for products using provided queries
export async function searchWithQueries(
  queries: SearchQuery[],
  imageData?: string,
  imageUrl?: string
): Promise<Product[]> {
  "use cache";
  
  try {
    // Execute all search queries in parallel
    const searchPromises = queries.map(async (searchQuery) => {
      const useImageData = searchQuery.includeImage ? imageData : undefined;
      const useImageUrl = searchQuery.includeImage ? imageUrl : undefined;
      
      return searchProducts(searchQuery.query, useImageData, useImageUrl);
    });

    const allResults = await Promise.all(searchPromises);

    // Flatten and deduplicate by product ID
    const allProducts = allResults.flat();
    const uniqueProducts = Array.from(
      new Map(allProducts.map((product) => [product.id, product])).values()
    );

    return uniqueProducts;
  } catch (error) {
    console.error("Error searching with queries:", error);
    return [];
  }
}

