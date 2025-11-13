"use client";

import { useQuery } from "@tanstack/react-query";
import type { SearchQuery } from "@/lib/types/search";
import { getImageHash } from "@/lib/image-hash";
import type { Product } from "@channel3/sdk/resources/products";

type UseQuickSearchResult = {
  data: Product[] | undefined;
  isFetching: boolean;
  error: Error | null;
};

type UseSearchOptions = {
  enabled?: boolean;
};

export function useQuickSearch(
  query: string,
  imageData?: string,
  imageUrl?: string,
  options?: UseSearchOptions
): UseQuickSearchResult {
  // Use a small hash instead of the full image data for cache key
  const imageHash = getImageHash(imageData, imageUrl);
  const hasSearchInput = !!query || !!imageData || !!imageUrl;
  const isEnabled = (options?.enabled ?? true) && hasSearchInput;
  
  const { data, isFetching, error } = useQuery({
    queryKey: ["search", "quick", query, imageHash],
    queryFn: async () => {
      const response = await fetch("/api/search/quick", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query, imageData, imageUrl }),
      });

      if (!response.ok) {
        const errorBody = await response.json().catch(() => ({}));
        throw new Error(errorBody.message || "Quick search failed");
      }

      const result = await response.json();
      return result.products as Product[];
    },
    enabled: isEnabled, // Only run query if search term exists and we're ready
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  return {
    data,
    isFetching,
    error: error as Error | null,
  };
}

// Phase 1: Get just the queries (fast)
export function useSmartQueries(
  query: string,
  imageData?: string,
  imageUrl?: string,
  options?: UseSearchOptions
) {
  // Use a small hash instead of the full image data for cache key
  const imageHash = getImageHash(imageData, imageUrl);
  const hasSearchInput = !!query || !!imageData || !!imageUrl;
  const isEnabled = (options?.enabled ?? true) && hasSearchInput;
  
  const { data, isFetching, error } = useQuery({
    queryKey: ["search", "smart-queries", query, imageHash],
    queryFn: async () => {
      const response = await fetch("/api/search/smart/queries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query, imageData, imageUrl }),
      });

      if (!response.ok) {
        const errorBody = await response.json().catch(() => ({}));
        throw new Error(errorBody.message || "Smart query generation failed");
      }

      const result = await response.json();
      return result.queries as SearchQuery[];
    },
    enabled: isEnabled,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  return {
    queries: data || [],
    isFetching,
    error: error as Error | null,
  };
}

// Phase 2: Get products using the queries from phase 1
export function useSmartSearchProducts(
  queries: SearchQuery[],
  imageData?: string,
  imageUrl?: string,
  options?: UseSearchOptions
): UseQuickSearchResult {
  // Use query strings, their includeImage flags, and a small image hash for cache key
  const imageHash = getImageHash(imageData, imageUrl);
  const cacheKey = queries.map(q => `${q.query}:${q.includeImage}`).join('|');
  const hasQueries = queries.length > 0;
  const isEnabled = (options?.enabled ?? true) && hasQueries;
  
  const { data, isFetching, error } = useQuery({
    queryKey: ["search", "smart-products", cacheKey, imageHash],
    queryFn: async () => {
      const response = await fetch("/api/search/smart/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ queries, imageData, imageUrl }),
      });

      if (!response.ok) {
        const errorBody = await response.json().catch(() => ({}));
        throw new Error(errorBody.message || "Smart product search failed");
      }

      const result = await response.json();
      return result.products as Product[];
    },
    enabled: isEnabled, // Only run when we have queries and we're ready
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  return {
    data,
    isFetching,
    error: error as Error | null,
  };
}

