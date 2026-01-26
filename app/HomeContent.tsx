"use client";

import { useEffect } from "react";
import Image from "next/image";
import { PromptInputProvider } from "@/components/ai-elements/prompt-input";
import { SearchBar } from "@/components/SearchBar";
import { LazyBackgroundBeams } from "@/components/LazyBackgroundBeams";
import { PoweredByChannel3 } from "@/components/PoweredByChannel3";
import { appConfig } from "@/lib/config";

export default function HomeContent() {
  // Restore scroll position when returning from product page
  useEffect(() => {
    if (typeof window === "undefined") {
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
  }, []);

  return (
    <PromptInputProvider>
      <div className="min-h-screen bg-background">
        {/* Logo in top left */}
        <div className="absolute top-4 left-4 z-20">
          <Image
            src={appConfig.logo}
            alt={appConfig.name}
            width={48}
            height={48}
            className="rounded-lg"
          />
        </div>
        <div className="empty-state-container relative">
          <LazyBackgroundBeams className="absolute inset-0" />
          <div className="empty-state-content relative z-10">
            <h1 className="empty-state-title">
              {appConfig.homeTitle}
            </h1>
            <SearchBar />
            <PoweredByChannel3 />
          </div>
        </div>
      </div>
    </PromptInputProvider>
  );
}

