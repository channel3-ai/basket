"use server";

import { searchProducts } from "@/lib/search";
import type { Product } from "@channel3/sdk/resources/products";
import { generateObject } from "ai";
import { z } from "zod";
import type { SearchQuery } from "@/lib/types/search";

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
    const hasImage = !!(imageData || imageUrl);
    const imageContext = hasImage
      ? "\n\nThe user has also attached an image. Consider whether the image should be included in each search query based on relevance."
      : "";

    const systemPrompt = `You are a shopping search assistant. Generate 2-4 optimized product search queries from natural language input.

Guidelines:
- Make queries specific and searchable (e.g., "button down shirt male black" not "nice shirt")
- Include brand names when mentioned or relevant
- Create diverse queries covering different aspects (style, brand, color)${imageContext ? '\n- Decide if the attached image should be included in each query based on relevance' : ''}
- Keep queries concise and product-focused`;

    // Build the user message with image if present
    const userMessage: Array<{ type: "text"; text: string } | { type: "image"; image: string }> = [
      { type: "text" as const, text: `Query: "${query}"` }
    ];
    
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
      system: systemPrompt,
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

