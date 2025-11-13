import { generateSmartQueries } from "@/app/search/actions";

export async function POST(request: Request) {
  try {
    const { query = "", imageData, imageUrl } = await request.json();
    const queries = await generateSmartQueries(query, imageData, imageUrl);
    return Response.json({ queries });
  } catch (error) {
    console.error("Smart search query API error:", error);
    return new Response(
      JSON.stringify({ message: "Unable to generate smart queries" }),
      { status: 500 }
    );
  }
}

