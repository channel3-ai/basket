import Image from "next/image";
import { appConfig } from "@/lib/config";

export function PoweredByChannel3({ centered = true, showText = true }: { centered?: boolean; showText?: boolean }) {
  // Don't render anything if showPoweredByChannel3 is disabled in config
  if (!appConfig.showPoweredByChannel3) {
    return null;
  }

  return (
    <a 
      href="https://trychannel3.com" 
      target="_blank" 
      rel="noopener noreferrer"
      className={`flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors ${centered ? 'justify-center mt-4' : ''}`}
    >
      {showText && <span>Powered by Channel3</span>}
      <Image 
        src="/channel3-logo-small-light.svg" 
        alt="Channel3" 
        width={20} 
        height={20}
        className="inline-block"
      />
    </a>
  );
}

