"use client";

import Link from "next/link";
import Image from "next/image";
import { PromptInputProvider } from "@/components/ai-elements/prompt-input";
import { SearchBar } from "@/components/SearchBar";
import { SearchResults } from "@/components/SearchResults";
import { ProductGrid } from "@/components/ProductGrid";
import { SmartSearchThinking } from "@/components/SmartSearchThinking";
import { PoweredByChannel3 } from "@/components/PoweredByChannel3";
import { useQuickSearch, useSmartQueries, useSmartSearchProducts } from "@/lib/useSearchQuery";
import { useEffect, useState } from "react";
import { getSearchImage, type SearchImageData } from "@/lib/search-image";
import { appConfig } from "@/lib/config";

type SearchPageContentProps = {
  query: string;
  mode: 'quick' | 'smart';
  imageKey?: string;
};

export default function SearchPageContent({ query, mode, imageKey }: SearchPageContentProps) {
  const [storedImage, setStoredImage] = useState<SearchImageData | null>(null);
  const [isImageReady, setIsImageReady] = useState(false);
  
  // Get image data from sessionStorage once we're on the client
  useEffect(() => {
    setIsImageReady(false);
    const imageData = getSearchImage();
    setStoredImage(imageData);
    setIsImageReady(true);
  }, [query, mode, imageKey]);

  const imageDataParam = storedImage?.type === 'base64' ? storedImage.data : undefined;
  const imageUrlParam = storedImage?.type === 'url' ? storedImage.data : undefined;
  const hasSearchImage = Boolean(imageDataParam || imageUrlParam);
  
  
  // Quick search: simple one-step
  const quickResult = useQuickSearch(
    mode === 'quick' ? query : '',
    imageDataParam,
    imageUrlParam,
    { enabled: isImageReady }
  );
  
  // Smart search: two-step waterfall
  // Step 1: Get AI-generated queries
  const smartQueriesResult = useSmartQueries(
    mode === 'smart' ? query : '',
    imageDataParam,
    imageUrlParam,
    { enabled: isImageReady }
  );
  // Step 2: Use those queries to search for products
  const smartProductsResult = useSmartSearchProducts(
    mode === 'smart' ? smartQueriesResult.queries : [],
    imageDataParam,
    imageUrlParam,
    { enabled: isImageReady }
  );
  
  const quickData = isImageReady ? quickResult.data : undefined;
  const smartData = isImageReady ? smartProductsResult.data : undefined;
  
  // Pick the right result based on mode
  const products = mode === 'smart' ? smartData : quickData;
  const isFetching = mode === 'smart'
    ? (smartQueriesResult.isFetching || smartProductsResult.isFetching)
    : quickResult.isFetching;
  const queries = mode === 'smart' ? smartQueriesResult.queries : [];
  const error = isImageReady
    ? mode === 'smart'
      ? smartQueriesResult.error || smartProductsResult.error
      : quickResult.error
    : null;
  const isImageSizeError = error?.message?.includes("Body exceeded 1 MB limit");
  
  // Show loading when fetching and no cached data
  const isLoading = !isImageReady || (isFetching && !products);
  
  // Restore scroll position when returning from product page
  useEffect(() => {
    if (typeof window === "undefined" || isLoading) {
      return;
    }
    
    const savedPosition = sessionStorage.getItem("scrollPosition");
    if (savedPosition) {
      const scrollY = parseInt(savedPosition, 10);
      // Use requestAnimationFrame to ensure DOM is ready
      requestAnimationFrame(() => {
        window.scrollTo(0, scrollY);
        // Clean up the saved position
        sessionStorage.removeItem("scrollPosition");
      });
    }
  }, [isLoading]);
  
  // Show queries when we have them during loading
  const showQueries = mode === 'smart' && queries.length > 0 && isLoading;
  
  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }
    
    if (products) {
      sessionStorage.setItem("lastSearchUrl", window.location.pathname + window.location.search);
    }
  }, [products, query, mode, imageKey]);
  

  return (
    <PromptInputProvider key={`${query}-${imageKey}`} initialInput={query}>
      <div className="min-h-screen bg-background">
        <div className="search-container-top">
          {/* Mobile layout: stacked */}
          <div className="w-full max-w-7xl mx-auto px-4 md:hidden">
            <div className="flex items-center justify-between mb-2">
              <Link href="/" className="flex-0">
                <Image
                  src={appConfig.logo}
                  alt={appConfig.name}
                  width={48}
                  height={48}
                  className="hover:opacity-80 transition-opacity"
                  priority
                />
              </Link>
              <PoweredByChannel3 centered={false} showText={true} />
            </div>
            <SearchBar isCompact initialMode={mode} />
          </div>
          
          {/* Desktop layout: centered with absolute positioning */}
          <div className="hidden md:flex w-full max-w-7xl mx-auto relative items-center justify-center px-4">
            <div className="absolute left-4 flex items-center">
              <Link href="/" className="flex-0">
                <Image
                  src={appConfig.logo}
                  alt={appConfig.name}
                  width={48}
                  height={48}
                  className="hover:opacity-80 transition-opacity"
                  priority
                />
              </Link>
            </div>
            <div className="w-full max-w-2xl">
              <SearchBar isCompact initialMode={mode} />
            </div>
            <div className="absolute right-4 flex items-center">
              {/* Show only logo between md (768px) and xl (1280px), full text on xl+ */}
              <div className="xl:hidden">
                <PoweredByChannel3 centered={false} showText={false} />
              </div>
              <div className="hidden xl:block">
                <PoweredByChannel3 centered={false} showText={true} />
              </div>
            </div>
          </div>
        </div>
        
        {/* Show loading or results */}
        {isLoading && !error ? (
          <SmartSearchThinking 
            mode={mode} 
            queries={showQueries ? queries : []}
            hasImage={hasSearchImage}
          />
        ) : error ? (
          <div className="product-grid-container">
            <p className="text-center text-sm text-muted-foreground">
              {isImageSizeError
                ? "The attached image is larger than 1 MB. Try using a smaller or more compressed image and search again."
                : "We couldn't complete your search. Please try again in a moment."}
            </p>
          </div>
        ) : (
          <div className="product-grid-container">
            <SearchResults count={products?.length || 0} />
            <ProductGrid products={products || []} />
          </div>
        )}
      </div>
    </PromptInputProvider>
  );
}
