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
  usePromptInputAttachments,
  usePromptInputController,
  type PromptInputMessage,
} from "@/components/ai-elements/prompt-input";
import { LiquidButton } from "@/components/ui/shadcn-io/liquid-button";
import { ImageIcon, CornerDownLeftIcon, XIcon } from "lucide-react";
import type { FormEvent } from "react";
import { useEffect, useRef, useState } from "react";
import { saveSearchImage, clearSearchImage, getSearchImage, type SearchImageData } from "@/lib/search-image";
import { getImageHash } from "@/lib/image-hash";
import { cn } from "@/lib/utils";

export type SearchBarProps = {
  isCompact?: boolean;
  onSubmit?: (message: PromptInputMessage, event: FormEvent<HTMLFormElement>) => void;
  initialMode?: "quick" | "smart";
};

// Regex to detect image URLs in text
const IMAGE_URL_REGEX = /https?:\/\/[^\s]+\.(jpg|jpeg|png|gif|webp|svg)(\?[^\s]*)?/i;

// Convert blob URL to base64
async function blobUrlToBase64(blobUrl: string): Promise<string> {
  const response = await fetch(blobUrl);
  const blob = await response.blob();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      resolve(result);
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

// Image upload/preview component - shows button or image preview
function ImageUploadButton({ isCompact = false }: { isCompact?: boolean }) {
  const attachments = usePromptInputAttachments();
  
  // Show image preview if file is attached
  if (attachments.files.length > 0) {
    const file = attachments.files[0];
    
    // Compact mode: show attachment without filename
    if (isCompact) {
      return (
        <PromptInputAttachment 
          data={file} 
          className="[&>span]:hidden" // Hide the filename span
        />
      );
    }
    
    // Full mode: hide button, let CustomAttachmentPreview show it
    return null;
  }
  
  // No files: show upload button
  return (
    <PromptInputButton onClick={() => attachments.openFileDialog()}>
      <ImageIcon />
    </PromptInputButton>
  );
}

// Custom attachment display component for non-compact mode - uses PromptInputAttachment
function CustomAttachmentPreview() {
  const attachments = usePromptInputAttachments();
  
  if (!attachments.files.length) {
    return null;
  }
  
  const file = attachments.files[0];
  
  return <PromptInputAttachment data={file} />;
}

// Inner component that has access to attachments context
function SearchBarInner({ isCompact = false, onSubmit, handleSubmit, searchMode, setSearchMode }: SearchBarProps & { handleSubmit: any; searchMode: 'quick' | 'smart'; setSearchMode: (mode: 'quick' | 'smart') => void }) {
  const attachments = usePromptInputAttachments();
  const controller = usePromptInputController();
  const isInitialMountRef = useRef(true);
  const imageControl = (!isCompact && attachments.files.length > 0)
    ? <CustomAttachmentPreview />
    : <ImageUploadButton isCompact={isCompact} />;
  
  // Restore image from sessionStorage ONLY on initial mount
  useEffect(() => {
    if (!isInitialMountRef.current) return;
    isInitialMountRef.current = false;
    
    const imageData = getSearchImage();
    if (imageData) {
      // Create a blob from the stored data
      const restoreImage = async () => {
        try {
          let blob: Blob;
          
          if (imageData.type === 'url') {
            // Fetch the URL to get a blob
            const response = await fetch(imageData.data);
            blob = await response.blob();
          } else {
            // Convert base64 to blob
            const response = await fetch(imageData.data);
            blob = await response.blob();
          }
          
          // Create a File object from the blob
          const file = new File([blob], 'image.jpg', { type: blob.type || 'image/jpeg' });
          attachments.add([file]);
        } catch (error) {
          console.error('Error restoring image:', error);
        }
      };
      
      restoreImage();
    }
  }, []); // Empty deps - only run once on mount
  
  // Track attachment changes and update sessionStorage
  const prevFilesRef = useRef(attachments.files);
  useEffect(() => {
    const prevFiles = prevFilesRef.current;
    const currentFiles = attachments.files;
    prevFilesRef.current = currentFiles;
    
    // Skip if this is the initial mount restoration
    if (!isInitialMountRef.current && prevFiles.length !== currentFiles.length) {
      if (currentFiles.length === 0) {
        // User removed the image
        clearSearchImage();
      } else if (currentFiles.length > 0 && currentFiles[0] !== prevFiles[0]) {
        // User added a new image - convert to base64 and save immediately
        const updateStoredImage = async () => {
          try {
            const file = currentFiles[0];
            const base64 = await blobUrlToBase64(file.url);
            saveSearchImage({ type: 'base64', data: base64 });
          } catch (error) {
            console.error('Error saving new image to sessionStorage:', error);
          }
        };
        updateStoredImage();
      }
    }
  }, [attachments.files]);
  
  // Watch for image URLs being pasted in the text input
  useEffect(() => {
    const textValue = controller.textInput.value;
    const imageUrlMatch = textValue.match(IMAGE_URL_REGEX);
    
    if (imageUrlMatch && attachments.files.length === 0) {
      const imageUrl = imageUrlMatch[0];
      
      // Fetch and add the image as an attachment
      const addImageFromUrl = async () => {
        try {
          const response = await fetch(imageUrl);
          const blob = await response.blob();
          const file = new File([blob], 'image.jpg', { type: blob.type || 'image/jpeg' });
          attachments.add([file]);
          
          // Remove the URL from the text input
          controller.textInput.setInput(textValue.replace(IMAGE_URL_REGEX, '').trim());
          
          // Don't save to sessionStorage here - let form submission handle it
        } catch (error) {
          console.error('Error loading image from URL:', error);
        }
      };
      
      addImageFromUrl();
    }
  }, [controller.textInput.value, attachments.files.length, controller]);
  
  return (
    <>
      {isCompact ? (
        <div className="flex w-full items-stretch gap-2 min-w-0">
          <div className="flex-shrink-0 flex items-center self-stretch pl-1 min-h-[1.75rem]">
            {imageControl}
          </div>
          <div className="flex-1 min-w-0 max-w-full flex items-center min-h-[1.75rem] max-h-[1.75rem]">
            <PromptInputTextarea 
              placeholder="Search for home decor and furniture..."
              className="!min-h-[1.75rem] !max-h-[1.75rem] !h-[1.75rem] min-w-0 w-full !field-sizing-fixed !px-0 !py-0 text-base !leading-[1.75rem] overflow-x-auto overflow-y-hidden whitespace-nowrap break-keep resize-none scrollbar-hide"
              rows={1}
            />
          </div>
        </div>
      ) : (
        <PromptInputTextarea 
          placeholder="Search for home decor and furniture..."
          className="text-2xl py-5"
        />
      )}
      <PromptInputFooter align={isCompact ? "inline-end" : "block-end"}>
        {!isCompact && (
          <PromptInputTools>
            {imageControl}
          </PromptInputTools>
        )}
        <div className="flex items-center gap-2">
          {/* Search mode toggle - simple toggle with labels */}
          <div className="flex items-center gap-2">
            <span className={cn(
              "text-[10px] font-medium transition-colors",
              searchMode === 'quick' ? "text-foreground" : "text-muted-foreground"
            )}>
              Quick
            </span>
            <button
              type="button"
              onClick={() => setSearchMode(searchMode === 'quick' ? 'smart' : 'quick')}
              className={cn(
                "relative inline-flex h-5 w-9 items-center rounded-full border transition-colors",
                searchMode === 'smart'
                  ? "bg-primary/80 border-primary shadow-sm"
                  : "bg-muted border-input"
              )}
              role="switch"
              aria-checked={searchMode === 'smart'}
              aria-label="Toggle search mode"
            >
              <span
                className={cn(
                  "inline-block h-3.5 w-3.5 transform rounded-full shadow-sm transition-transform transition-colors border",
                  searchMode === 'smart'
                    ? "translate-x-[1.125rem] bg-primary-foreground border-primary-foreground/70"
                    : "translate-x-0.5 bg-background border-input"
                )}
              />
            </button>
            <span className={cn(
              "text-[10px] font-medium transition-colors",
              searchMode === 'smart' ? "text-foreground" : "text-muted-foreground"
            )}>
              Smart
            </span>
          </div>
          <LiquidButton 
            type="submit" 
            size="icon"
            variant="default"
            aria-label="Submit"
          >
            <CornerDownLeftIcon className="size-4" />
          </LiquidButton>
        </div>
      </PromptInputFooter>
    </>
  );
}

export function SearchBar({ isCompact = false, onSubmit, initialMode }: SearchBarProps) {
  const router = useRouter();
  
  // Search mode state with localStorage persistence
  const [searchMode, setSearchMode] = useState<'quick' | 'smart'>(() => initialMode ?? 'quick');
  
  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    if (initialMode) {
      setSearchMode(initialMode);
      localStorage.setItem('searchMode', initialMode);
      return;
    }
    
    const savedMode = localStorage.getItem('searchMode') as 'quick' | 'smart' | null;
    if (savedMode === 'quick' || savedMode === 'smart') {
      setSearchMode(savedMode);
    }
  }, [initialMode]);
  
  // Save search mode to localStorage when it changes
  const handleSetSearchMode = (mode: 'quick' | 'smart') => {
    setSearchMode(mode);
    if (typeof window !== 'undefined') {
      localStorage.setItem('searchMode', mode);
    }
  };

  const handleSubmit = async (message: PromptInputMessage, event: FormEvent<HTMLFormElement>): Promise<void> => {
    // If custom onSubmit is provided, use it
    if (onSubmit) {
      onSubmit(message, event);
      return;
    }

    let queryText = message.text.trim();
    let imageData: SearchImageData | null = null;

    // Step 1: Check if files were uploaded (attachments take priority)
    if (message.files && message.files.length > 0) {
      try {
        const file = message.files[0];
        // file.url is a blob URL created by URL.createObjectURL
        const base64 = await blobUrlToBase64(file.url);
        imageData = { type: 'base64', data: base64 };
      } catch (error) {
        console.error('Error converting file to base64:', error);
      }
    }
    // Step 2: If no files, check if text contains an image URL
    else {
      const imageUrlMatch = queryText.match(IMAGE_URL_REGEX);
      if (imageUrlMatch) {
        const imageUrl = imageUrlMatch[0];
        imageData = { type: 'url', data: imageUrl };
        // Remove the URL from the query text
        queryText = queryText.replace(IMAGE_URL_REGEX, '').trim();
      }
    }

    // Compute hash for the image (used for routing so cache keys update)
    const imageHashParam = imageData
      ? getImageHash(
          imageData.type === 'base64' ? imageData.data : undefined,
          imageData.type === 'url' ? imageData.data : undefined
        )
      : null;

    // Save image data to sessionStorage if present
    if (imageData) {
      saveSearchImage(imageData);
    } else {
      clearSearchImage();
    }

    // Navigate to search page with query (or empty if image-only)
    if (queryText || imageData) {
      const modeParam = searchMode === 'smart' ? '&mode=smart' : '';
      const imageParam = imageHashParam ? `&img=${encodeURIComponent(imageHashParam)}` : '';
      router.push(`/search?q=${encodeURIComponent(queryText)}${modeParam}${imageParam}`);
    }
    
    // Return a never-resolving promise to prevent PromptInput from auto-clearing
    // The input will be synced via the provider's initialInput prop when URL changes
    return new Promise<void>(() => {});
  };

  return (
    <div className="search-wrapper">
      <PromptInput 
        onSubmit={handleSubmit} 
        accept="image/*" 
        syncHiddenInput
        groupClassName={isCompact ? "min-h-[3.75rem] max-w-full" : undefined}
      >
        <SearchBarInner 
          isCompact={isCompact} 
          onSubmit={onSubmit} 
          handleSubmit={handleSubmit}
          searchMode={searchMode}
          setSearchMode={handleSetSearchMode}
        />
      </PromptInput>
    </div>
  );
}


