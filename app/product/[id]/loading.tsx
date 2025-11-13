import { Skeleton } from "@/components/ui/skeleton";

export default function ProductLoading() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header with close button skeleton */}
      <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-4 py-3">
          <Skeleton className="h-10 w-10 rounded-md" />
        </div>
      </div>

      {/* Product details content */}
      <div className="container mx-auto px-4 py-8">
        <div className="product-details-layout">
          {/* Image gallery skeleton */}
          <div className="w-full">
            <Skeleton className="aspect-square w-full rounded-lg" />
            <div className="mt-4 flex gap-2">
              <Skeleton className="h-16 w-16 rounded-md" />
              <Skeleton className="h-16 w-16 rounded-md" />
              <Skeleton className="h-16 w-16 rounded-md" />
              <Skeleton className="h-16 w-16 rounded-md" />
            </div>
          </div>

          {/* Product info skeleton */}
          <div className="space-y-6">
            {/* Brand */}
            <Skeleton className="h-4 w-32" />

            {/* Title */}
            <Skeleton className="h-10 w-full" />

            {/* Price and availability */}
            <div className="flex items-center gap-4">
              <Skeleton className="h-8 w-24" />
              <Skeleton className="h-6 w-20" />
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>

            {/* Divider */}
            <div className="my-6">
              <Skeleton className="h-px w-full" />
            </div>

            {/* Details section */}
            <div className="space-y-3">
              <Skeleton className="h-6 w-32" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-2/3" />
            </div>

            {/* Button */}
            <Skeleton className="h-12 w-full rounded-lg" />
          </div>
        </div>
      </div>
    </div>
  );
}

