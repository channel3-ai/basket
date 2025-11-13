export default function Loading() {
  return (
    <div className="min-h-screen bg-background">
      <div className="search-container-top">
        <div className="search-wrapper">
          <div className="h-16 animate-pulse bg-muted rounded-lg" />
        </div>
      </div>
      <div className="product-grid-container">
        <div className="h-8 w-32 animate-pulse bg-muted rounded mb-6" />
        <div className="product-grid">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-96 animate-pulse bg-muted rounded-lg" />
          ))}
        </div>
      </div>
    </div>
  );
}

