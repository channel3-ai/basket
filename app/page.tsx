"use client";

import { useState } from "react";
import { PromptInputProvider, type PromptInputMessage } from "@/components/ai-elements/prompt-input";
import { SearchBar } from "@/components/SearchBar";
import { SearchResults } from "@/components/SearchResults";
import { ProductGrid } from "@/components/ProductGrid";
import { PLACEHOLDER_PRODUCTS } from "@/lib/placeholder-data";
import { BackgroundBeams } from "@/components/ui/shadcn-io/background-beams";

export default function Home() {
  const [hasSearched, setHasSearched] = useState(false);

  function handleSearch(message: PromptInputMessage) {
    if (message.text.trim()) {
      setHasSearched(true);
    }
  }

  return (
    <PromptInputProvider>
      <div className="min-h-screen bg-background">
        {hasSearched ? (
          <>
            <div className="search-container-top">
              <SearchBar isCompact onSubmit={handleSearch} />
            </div>
            <div className="product-grid-container">
              <SearchResults count={PLACEHOLDER_PRODUCTS.length} />
              <ProductGrid products={PLACEHOLDER_PRODUCTS} />
            </div>
          </>
        ) : (
          <div className="empty-state-container relative">
            <BackgroundBeams className="absolute inset-0" />
            <div className="empty-state-content relative z-10">
              <h1 className="empty-state-title">
                What can I help you find?
              </h1>
              <SearchBar onSubmit={handleSearch} />
            </div>
          </div>
        )}
      </div>
    </PromptInputProvider>
  );
}
