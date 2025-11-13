"use client";

import dynamic from "next/dynamic";

// Lazy load BackgroundBeams to reduce initial bundle size
const BackgroundBeams = dynamic(
  () => import("@/components/ui/shadcn-io/background-beams").then(mod => ({ default: mod.BackgroundBeams })),
  { ssr: false, loading: () => null }
);

export function LazyBackgroundBeams({ className }: { className?: string }) {
  return <BackgroundBeams className={className} />;
}

