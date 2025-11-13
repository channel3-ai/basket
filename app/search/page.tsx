import { PromptInputProvider } from "@/components/ai-elements/prompt-input";
import { SearchBar } from "@/components/SearchBar";
import { SearchResults } from "@/components/SearchResults";
import { ProductGrid } from "@/components/ProductGrid";
import { PLACEHOLDER_PRODUCTS } from "@/lib/placeholder-data";

type SearchPageProps = {
  searchParams: Promise<{ q?: string }>;
};

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q: query = "" } = await searchParams;

  // TODO: Replace with actual API call
  // For now, we'll just show all products as placeholder
  // In production, this would be an async server-side data fetch:
  // const products = await fetchSearchResults(query);
  const products = PLACEHOLDER_PRODUCTS;

  return (
    <PromptInputProvider initialInput={query}>
      <div className="min-h-screen bg-background">
        <div className="search-container-top">
          <SearchBar isCompact />
        </div>
        <div className="product-grid-container">
          <SearchResults count={products.length} />
          <ProductGrid products={products} />
        </div>
      </div>
    </PromptInputProvider>
  );
}

