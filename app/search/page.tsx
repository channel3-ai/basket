import SearchPageContent from "./SearchPageContent";
import { searchProducts } from "@/lib/search";

type SearchPageProps = {
  searchParams: Promise<{ q?: string }>;
};

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q = "" } = await searchParams;
  const products = await searchProducts(q);
  
  return <SearchPageContent query={q} products={products} />;
}

