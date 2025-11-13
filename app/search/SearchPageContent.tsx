"use client";

import Link from "next/link";
import Image from "next/image";
import { PromptInputProvider } from "@/components/ai-elements/prompt-input";
import { SearchBar } from "@/components/SearchBar";
import { SearchResults } from "@/components/SearchResults";
import { ProductGrid } from "@/components/ProductGrid";
import { searchProducts } from "@/lib/search";
import { Shimmer } from "@/components/ai-elements/shimmer";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import type { Product } from "@channel3/sdk/resources/products";

type SearchPageContentProps = {
  initialQuery?: string;
};

export default function SearchPageContent({ initialQuery = "" }: SearchPageContentProps) {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || initialQuery;
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true);
      setProducts([]); // Clear products immediately when search changes
      try {
        const results = await searchProducts(query);
        setProducts(results);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
    
    // Store the current search URL in sessionStorage
    if (typeof window !== 'undefined' && query) {
      sessionStorage.setItem('lastSearchUrl', `/search?q=${encodeURIComponent(query)}`);
    }
  }, [query]);

  return (
    <PromptInputProvider initialInput={query}>
      <div className="min-h-screen bg-background">
        <div className="search-container-top">
          <div className="w-full max-w-7xl mx-auto flex items-center gap-2">
            <Link href="/" className="flex-shrink-0">
              <Image
                src="/wonton.png"
                alt="Wonton"
                width={48}
                height={48}
                className="hover:opacity-80 transition-opacity"
              />
            </Link>
            <div className="flex-1 flex justify-center">
              <SearchBar isCompact />
            </div>
            {/* Spacer to keep SearchBar centered */}
            <div className="flex-shrink-0 w-12" />
          </div>
        </div>
        <div className="product-grid-container">
          {isLoading ? (
            <div className="flex items-center justify-center py-24">
              <Shimmer className="text-sm text-muted-foreground font-normal" duration={2.5} spread={3}>
                Searching...
              </Shimmer>
            </div>
          ) : (
            <>
          <SearchResults count={products.length} />
          <ProductGrid products={products} />
            </>
          )}
        </div>
      </div>
    </PromptInputProvider>
  );
}

