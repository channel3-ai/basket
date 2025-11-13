import Link from "next/link";
import Image from "next/image";
import { Shimmer } from "@/components/ai-elements/shimmer";
import { SearchBar } from "@/components/SearchBar";
import { PromptInputProvider } from "@/components/ai-elements/prompt-input";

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
          <div className="flex items-center justify-center py-24">
            <Shimmer className="text-sm text-muted-foreground font-normal" duration={2.5} spread={3}>
              Searching...
            </Shimmer>
          </div>
        </div>
      </div>
    </PromptInputProvider>
  );
}

