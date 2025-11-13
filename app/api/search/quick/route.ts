import { performSearch } from "@/app/search/actions";

export async function POST(request: Request) {
  try {
    const { query = "", imageData, imageUrl } = await request.json();
    const products = await performSearch(query, imageData, imageUrl);
    return Response.json({ products });
  } catch (error) {
    console.error("Quick search API error:", error);
    return new Response(
      JSON.stringify({ message: "Unable to perform search" }),
      { status: 500 }
    );
  }
}

