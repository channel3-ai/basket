"use client";

import { Shimmer } from "@/components/ai-elements/shimmer";
import type { SearchQuery } from "@/lib/types/search";

type SmartSearchThinkingProps = {
  mode: 'quick' | 'smart';
  queries?: SearchQuery[];
  hasImage?: boolean;
};

export function SmartSearchThinking({ mode, queries = [], hasImage = false }: SmartSearchThinkingProps) {
  const truncateQuery = (query: string, maxLength: number = 50) => {
    if (query.length <= maxLength) return query;
    return query.substring(0, maxLength) + '...';
  };

  return (
    <div className="product-grid-container">
      <div className="flex flex-col items-center pt-12 gap-3">
        {/* Always show main searching message */}
        <Shimmer className="text-sm text-muted-foreground font-normal" duration={2.5} spread={3}>
          {mode === 'smart' ? 'Smart searching...' : 'Searching...'}
        </Shimmer>
        
        {/* For smart mode, show specific queries below as they arrive */}
        {mode === 'smart' && queries.length > 0 && (
          <>
            {queries.map((searchQuery, index) => {
              const truncatedQuery = truncateQuery(searchQuery.query);
              const shouldShowImageSuffix = hasImage && searchQuery.includeImage;
              return (
                <Shimmer key={index} className="text-sm text-muted-foreground font-normal" duration={2.5} spread={3}>
                  {shouldShowImageSuffix
                    ? `Searching for "${truncatedQuery}" with Image`
                    : `Searching for "${truncatedQuery}"`
                  }
                </Shimmer>
              );
            })}
          </>
        )}
      </div>
    </div>
  );
}

