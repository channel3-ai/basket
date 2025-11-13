import { PromptInputProvider } from "@/components/ai-elements/prompt-input";
import { SearchBar } from "@/components/SearchBar";
import { LazyBackgroundBeams } from "@/components/LazyBackgroundBeams";

export default function HomeContent() {
  return (
    <PromptInputProvider>
      <div className="min-h-screen bg-background">
        <div className="empty-state-container relative">
          <LazyBackgroundBeams className="absolute inset-0" />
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

