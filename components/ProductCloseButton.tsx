"use client";

import { useRouter } from "next/navigation";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ProductCloseButton() {
  const router = useRouter();
  
  const handleClose = () => {
    // Check sessionStorage for the last search URL
    if (typeof window !== 'undefined') {
      const lastSearchUrl = sessionStorage.getItem('lastSearchUrl');
      if (lastSearchUrl) {
        router.push(lastSearchUrl);
        return;
      }
    }
    
    // Otherwise, go to home
    router.push("/");
  };

  return (
    <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4 py-3">
        <Button
          variant="ghost"
          size="icon"
          onClick={handleClose}
          className="hover:bg-accent"
        >
          <X className="h-5 w-5" />
          <span className="sr-only">Close</span>
        </Button>
      </div>
    </div>
  );
}

