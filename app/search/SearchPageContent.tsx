"use client";

import Link from "next/link";
import Image from "next/image";
import { PromptInputProvider } from "@/components/ai-elements/prompt-input";
import { SearchBar } from "@/components/SearchBar";
import { SearchResults } from "@/components/SearchResults";
import { ProductGrid } from "@/components/ProductGrid";
import { useEffect, useState } from "react";
import type { Product } from "@channel3/sdk/resources/products";
import { getSearchImage } from "@/lib/search-image";
import { performSearch } from "./actions";

type SearchPageContentProps = {
  query: string;
  products: Product[];
};

export default function SearchPageContent({ query, products: initialProducts }: SearchPageContentProps) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Store the current search URL in sessionStorage
    if (typeof window !== 'undefined' && query) {
      sessionStorage.setItem('lastSearchUrl', `/search?q=${encodeURIComponent(query)}`);
    }

    // Perform search with image data if available
    const searchWithImage = async () => {
      const imageData = getSearchImage();
      
      // If we have image data, perform a new search
      if (imageData) {
        setIsLoading(true);
        try {
          let imageUrl: string | undefined;
          let base64Image: string | undefined;

          if (imageData.type === 'url') {
            imageUrl = imageData.data;
          } else {
            base64Image = imageData.data;
          }

          // Pass undefined for query if it's empty
          const queryParam = query && query.trim() !== '' ? query : undefined;
          const results = await performSearch(queryParam || '', base64Image, imageUrl);
          setProducts(results);
        } catch (error) {
          console.error('Error performing image search:', error);
          // Fall back to initial products on error
          setProducts(initialProducts);
        } finally {
          setIsLoading(false);
        }
      } else {
        // No image data, use initial products from server
        setProducts(initialProducts);
      }
    };

    searchWithImage();
  }, [query, initialProducts]);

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
            <div className="flex items-center justify-center py-12">
              <div className="text-muted-foreground">Loading...</div>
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

