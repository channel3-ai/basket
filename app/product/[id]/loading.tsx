export default function Loading() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header skeleton */}
      <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-4 py-3">
          <div className="h-10 w-10 animate-pulse bg-muted rounded" />
        </div>
      </div>

      {/* Content skeleton */}
      <div className="container mx-auto px-4 py-8">
        <div className="product-details-layout">
          {/* Image section skeleton */}
          <div className="product-images-section">
            <div className="aspect-square w-full animate-pulse bg-muted rounded-lg mb-4" />
            <div className="thumbnail-grid">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="aspect-square animate-pulse bg-muted rounded-md" />
              ))}
            </div>
          </div>

          {/* Info section skeleton */}
          <div className="product-info-section space-y-6">
            <div className="h-4 w-24 animate-pulse bg-muted rounded" />
            <div className="h-10 w-3/4 animate-pulse bg-muted rounded" />
            <div className="h-8 w-32 animate-pulse bg-muted rounded" />
            <div className="h-px animate-pulse bg-muted" />
            <div className="space-y-2">
              <div className="h-4 w-full animate-pulse bg-muted rounded" />
              <div className="h-4 w-full animate-pulse bg-muted rounded" />
              <div className="h-4 w-2/3 animate-pulse bg-muted rounded" />
            </div>
            <div className="h-px animate-pulse bg-muted" />
            <div className="h-4 w-48 animate-pulse bg-muted rounded" />
            <div className="h-12 w-48 animate-pulse bg-muted rounded" />
          </div>
        </div>
      </div>
    </div>
  );
}

