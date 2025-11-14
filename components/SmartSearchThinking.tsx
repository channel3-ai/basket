"use client";

import { useEffect, useState, useMemo } from "react";
import { Shimmer } from "@/components/ai-elements/shimmer";
import type { SearchQuery } from "@/lib/types/search";

type SmartSearchThinkingProps = {
  mode: 'quick' | 'smart';
  queries?: SearchQuery[];
  hasImage?: boolean;
};

const HARDCODED_PHRASES = [
  "Window shopping ...",
  "Browsing some aisles…",
  "Looking in the back...",
  "Strolling through the store…"
];

export function SmartSearchThinking({ mode, queries = [], hasImage = false }: SmartSearchThinkingProps) {
  // Start at a random index for hardcoded phrases
  const [currentIndex, setCurrentIndex] = useState(() => 
    Math.floor(Math.random() * HARDCODED_PHRASES.length)
  );
  const [isExiting, setIsExiting] = useState(false);

  const truncateQuery = (query: string, maxLength: number = 50) => {
    if (query.length <= maxLength) return query;
    return query.substring(0, maxLength) + '...';
  };

  // Build the messages array based on mode and available queries
  const messages = useMemo(() => {
    // Quick mode always uses hardcoded phrases
    if (mode === 'quick') {
      return HARDCODED_PHRASES;
    }

    // Smart mode: use queries if available, otherwise use hardcoded phrases
    if (mode === 'smart' && queries.length > 0) {
      return queries.map((searchQuery) => {
        const truncatedQuery = truncateQuery(searchQuery.query);
        const shouldShowImageSuffix = hasImage && searchQuery.includeImage;
        return shouldShowImageSuffix
          ? `Searching for "${truncatedQuery}" with Image`
          : `Searching for "${truncatedQuery}"`;
      });
    }

    // Default to hardcoded phrases
    return HARDCODED_PHRASES;
  }, [mode, queries, hasImage]);

  // Reset index when messages array changes to avoid out-of-bounds
  useEffect(() => {
    setCurrentIndex(0);
    setIsExiting(false);
  }, [messages]);

  // Rotate through messages on an interval with fade animation
  useEffect(() => {
    if (messages.length === 0) return;

    const interval = setInterval(() => {
      // Start exit animation
      setIsExiting(true);
      
      // After exit animation completes, update index and start enter animation
      setTimeout(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % messages.length);
        setIsExiting(false);
      }, 200); // Half of the transition duration for smooth crossfade
    }, 1000); // Rotate every 1 second (half of previous 2 seconds)

    return () => clearInterval(interval);
  }, [messages.length]);

  // Fallback if no messages available
  if (messages.length === 0) {
    return null;
  }

  return (
    <div className="product-grid-container">
      <div className="flex flex-col items-center pt-12 gap-3">
        <div className="relative min-h-6 flex items-center justify-center w-full max-w-2xl px-4">
          <Shimmer 
            className={`text-sm text-muted-foreground font-normal absolute transition-all duration-300 whitespace-nowrap ${
              isExiting ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0'
            }`}
            duration={1.25} 
            spread={3}
          >
            {messages[currentIndex]}
          </Shimmer>
        </div>
      </div>
    </div>
  );
}

