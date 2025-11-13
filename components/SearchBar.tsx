"use client";

import { useRouter } from "next/navigation";
import {
  PromptInput,
  PromptInputTextarea,
  PromptInputFooter,
  PromptInputTools,
  PromptInputAttachments,
  PromptInputAttachment,
  PromptInputButton,
  type PromptInputMessage,
} from "@/components/ai-elements/prompt-input";
import { LiquidButton } from "@/components/ui/shadcn-io/liquid-button";
import { ImageIcon, CornerDownLeftIcon } from "lucide-react";
import type { FormEvent } from "react";

export type SearchBarProps = {
  isCompact?: boolean;
  onSubmit?: (message: PromptInputMessage, event: FormEvent<HTMLFormElement>) => void;
};

export function SearchBar({ isCompact = false, onSubmit }: SearchBarProps) {
  const router = useRouter();

  const handleSubmit = (message: PromptInputMessage, event: FormEvent<HTMLFormElement>) => {
    // If custom onSubmit is provided, use it
    if (onSubmit) {
      onSubmit(message, event);
      return;
    }

    // Default behavior: navigate to search page with query
    const query = message.text.trim();
    if (query) {
      router.push(`/search?q=${encodeURIComponent(query)}`);
    }
  };

  return (
    <div className="search-wrapper">
      <PromptInput onSubmit={handleSubmit} accept="image/*" multiple>
        <PromptInputAttachments>
          {(attachment) => <PromptInputAttachment data={attachment} />}
        </PromptInputAttachments>
        <PromptInputTextarea 
          placeholder="Search for home decor and furniture..."
          className={isCompact ? "min-h-[2.75rem] py-2.5 text-base" : "text-2xl py-5"}
        />
        <PromptInputFooter align={isCompact ? "inline-end" : "block-end"}>
          <PromptInputTools>
            <PromptInputButton>
              <ImageIcon />
            </PromptInputButton>
          </PromptInputTools>
          <LiquidButton 
            type="submit" 
            size="icon"
            variant="default"
            aria-label="Submit"
          >
            <CornerDownLeftIcon className="size-4" />
          </LiquidButton>
        </PromptInputFooter>
      </PromptInput>
    </div>
  );
}

