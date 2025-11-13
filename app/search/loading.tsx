import Link from "next/link";
import Image from "next/image";
import { PromptInputProvider } from "@/components/ai-elements/prompt-input";
import { SearchBar } from "@/components/SearchBar";
import { SmartSearchThinking } from "@/components/SmartSearchThinking";

export default function SearchLoading() {
  return (
    <PromptInputProvider initialInput="">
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
                priority
              />
            </Link>
            <div className="flex-1 flex justify-center">
              <SearchBar isCompact />
            </div>
            <div className="flex-shrink-0 w-12" />
          </div>
        </div>
        <SmartSearchThinking mode="quick" />
      </div>
    </PromptInputProvider>
  );
}

