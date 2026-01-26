import Link from "next/link";
import Image from "next/image";
import { PromptInputProvider } from "@/components/ai-elements/prompt-input";
import { SearchBar } from "@/components/SearchBar";
import { SmartSearchThinking } from "@/components/SmartSearchThinking";
import { PoweredByChannel3 } from "@/components/PoweredByChannel3";
import { appConfig } from "@/lib/config";

export default function SearchLoading() {
  return (
    <PromptInputProvider initialInput="">
      <div className="min-h-screen bg-background">
        <div className="search-container-top">
          <div className="w-full max-w-7xl mx-auto flex items-center gap-2">
            <div className="flex-1 flex justify-start">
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
            <div className="flex-1 flex justify-center">
              <SearchBar isCompact />
            </div>
            <div className="flex-1 flex justify-end">
              <PoweredByChannel3 centered={false} />
            </div>
          </div>
        </div>
        <SmartSearchThinking mode="quick" />
      </div>
    </PromptInputProvider>
  );
}

