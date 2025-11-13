"use client";

import { PromptInputProvider } from "@/components/ai-elements/prompt-input";
import { SearchBar } from "@/components/SearchBar";
import { BackgroundBeams } from "@/components/ui/shadcn-io/background-beams";

export default function HomeContent() {
  return (
    <PromptInputProvider>
      <div className="min-h-screen bg-background">
        <div className="empty-state-container relative">
          <BackgroundBeams className="absolute inset-0" />
          <div className="empty-state-content relative z-10">
            <h1 className="empty-state-title">
              What can I help you find?
            </h1>
            <SearchBar />
          </div>
        </div>
      </div>
    </PromptInputProvider>
  );
}

