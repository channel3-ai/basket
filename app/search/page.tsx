import { Suspense } from "react";
import SearchPageContent from "./SearchPageContent";
import { Shimmer } from "@/components/ai-elements/shimmer";

type SearchPageProps = {
  searchParams: Promise<{ q?: string }>;
};

async function SearchPageWrapper({ searchParams }: SearchPageProps) {
  const { q } = await searchParams;
  return <SearchPageContent initialQuery={q} />;
}

export default function SearchPage({ searchParams }: SearchPageProps) {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Shimmer className="text-sm text-muted-foreground font-normal" duration={2.5} spread={3}>
          Loading...
        </Shimmer>
      </div>
    }>
      <SearchPageWrapper searchParams={searchParams} />
    </Suspense>
  );
}

