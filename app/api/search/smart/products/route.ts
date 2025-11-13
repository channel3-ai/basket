import { searchWithQueries } from "@/app/search/actions";
import type { SearchQuery } from "@/lib/types/search";

export async function POST(request: Request) {
  try {
    const { queries = [], imageData, imageUrl } = await request.json();
    const products = await searchWithQueries(
      queries as SearchQuery[],
      imageData,
      imageUrl
    );

    return Response.json({ products });
  } catch (error) {
    console.error("Smart product search API error:", error);
    return new Response(
      JSON.stringify({ message: "Unable to search with queries" }),
      { status: 500 }
    );
  }
}

